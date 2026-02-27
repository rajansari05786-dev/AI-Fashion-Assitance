import React, { useState, useRef } from 'react';
import { Order } from '../types';
import { X, Package, Clock, Truck, CheckCircle2, ChevronLeft, Download, Receipt, MapPin, CreditCard, ArrowRight, Loader2 } from 'lucide-react';
import * as htmlToImage from 'html-to-image';
import { jsPDF } from 'jspdf';

interface Props {
  orders: Order[];
  onClose: () => void;
}

export function OrdersModal({ orders, onClose }: Props) {
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const invoiceRef = useRef<HTMLDivElement>(null);

  const selectedOrder = orders.find(o => o.id === selectedOrderId);

  const handleDownloadPDF = async () => {
    if (!invoiceRef.current || !selectedOrder) return;
    
    setIsDownloading(true);
    try {
      // Temporarily hide the download button during capture
      const downloadBtn = invoiceRef.current.querySelector('[data-html2canvas-ignore]') as HTMLElement;
      if (downloadBtn) downloadBtn.style.display = 'none';

      const imgData = await htmlToImage.toPng(invoiceRef.current, {
        quality: 1,
        pixelRatio: 2,
        backgroundColor: '#ffffff'
      });
      
      if (downloadBtn) downloadBtn.style.display = '';

      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      
      // Calculate height to maintain aspect ratio
      const imgProps = pdf.getImageProperties(imgData);
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`VogueAI_Invoice_${selectedOrder.id}.pdf`);
    } catch (error) {
      console.error('Failed to generate PDF', error);
      alert('Failed to generate PDF. Please try again.');
      
      // Ensure button is restored on error
      const downloadBtn = invoiceRef.current.querySelector('[data-html2canvas-ignore]') as HTMLElement;
      if (downloadBtn) downloadBtn.style.display = '';
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex justify-end print:bg-white print:static print:inset-auto">
      <div className={`bg-[#fcfcfc] w-full h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300 print:shadow-none print:w-full print:h-auto ${selectedOrderId ? 'max-w-4xl' : 'max-w-lg'}`}>
        <div className="p-8 border-b border-stone-200 flex justify-between items-center bg-white print:hidden">
          {selectedOrderId ? (
            <button onClick={() => setSelectedOrderId(null)} className="flex items-center gap-2 text-stone-500 hover:text-stone-900 transition-colors font-medium text-sm uppercase tracking-widest">
              <ChevronLeft className="w-4 h-4" />
              Back to Orders
            </button>
          ) : (
            <h2 className="text-2xl font-serif italic flex items-center gap-3">
              <Package className="w-5 h-5" />
              My Orders
            </h2>
          )}
          <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-full transition-colors text-stone-400 hover:text-stone-900">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 print:p-0 print:overflow-visible">
          {!selectedOrderId ? (
            // LIST VIEW
            orders.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-stone-400 space-y-6">
                <Package className="w-16 h-16 opacity-20" />
                <p className="font-serif italic text-xl">No orders yet</p>
                <p className="text-sm font-light">Your order history will appear here.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {orders.map(order => (
                  <div key={order.id} className="bg-white border border-stone-200 p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer group" onClick={() => setSelectedOrderId(order.id)}>
                    <div className="flex justify-between items-start mb-4 pb-4 border-b border-stone-100">
                      <div>
                        <p className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">Order #{order.id}</p>
                        <p className="text-sm text-stone-600 font-medium">{order.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-serif text-lg">₹{order.total.toLocaleString('en-IN')}</p>
                        <div className="flex items-center gap-1.5 mt-1 text-xs font-bold uppercase tracking-widest text-indigo-600">
                          {order.status === 'Processing' && <Clock className="w-3 h-3" />}
                          {order.status === 'Shipped' && <Truck className="w-3 h-3" />}
                          {order.status === 'Delivered' && <CheckCircle2 className="w-3 h-3" />}
                          {order.status}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex -space-x-3">
                        {order.items.slice(0, 3).map((item, i) => (
                          <img key={i} src={item.imageUrl} alt={item.name} className="w-10 h-10 rounded-full object-cover border-2 border-white bg-stone-100" />
                        ))}
                        {order.items.length > 3 && (
                          <div className="w-10 h-10 rounded-full border-2 border-white bg-stone-100 flex items-center justify-center text-xs font-bold text-stone-500">
                            +{order.items.length - 3}
                          </div>
                        )}
                      </div>
                      <span className="text-sm font-medium text-stone-900 flex items-center gap-1 group-hover:text-indigo-600 transition-colors">
                        View Details <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : (
            // DETAIL / INVOICE VIEW
            selectedOrder && (
              <div ref={invoiceRef} className="bg-white border border-stone-200 p-8 md:p-12 shadow-sm max-w-3xl mx-auto print:border-none print:shadow-none print:p-0">
                {/* Header */}
                <div className="flex justify-between items-start mb-12">
                  <div>
                    <h1 className="text-4xl font-serif italic text-stone-900 mb-2">VogueAI.</h1>
                    <p className="text-stone-500 text-sm">Official Payment Receipt & Invoice</p>
                  </div>
                  <div className="text-right print:hidden" data-html2canvas-ignore>
                    <button 
                      onClick={handleDownloadPDF} 
                      disabled={isDownloading}
                      className="flex items-center gap-2 text-stone-600 hover:text-stone-900 transition-colors text-sm font-medium uppercase tracking-widest border border-stone-200 px-4 py-2 rounded-lg hover:bg-stone-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isDownloading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4" />
                          Download PDF
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Order Info Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 pb-8 border-b border-stone-100">
                  <div>
                    <p className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">Order Number</p>
                    <p className="font-medium text-stone-900">#{selectedOrder.id}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">Date</p>
                    <p className="font-medium text-stone-900">{selectedOrder.date}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">Status</p>
                    <p className="font-medium text-indigo-600 flex items-center gap-1.5">
                      {selectedOrder.status === 'Processing' && <Clock className="w-3 h-3" />}
                      {selectedOrder.status === 'Shipped' && <Truck className="w-3 h-3" />}
                      {selectedOrder.status === 'Delivered' && <CheckCircle2 className="w-3 h-3" />}
                      {selectedOrder.status}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">Transaction ID</p>
                    <p className="font-medium text-stone-900">{selectedOrder.transactionId}</p>
                  </div>
                </div>

                {/* Addresses & Payment */}
                <div className="grid md:grid-cols-2 gap-12 mb-12">
                  <div>
                    <h3 className="text-sm font-bold text-stone-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-stone-400" /> Shipping Details
                    </h3>
                    <div className="text-stone-600 text-sm leading-relaxed">
                      <p className="font-medium text-stone-900">John Doe</p>
                      <p>123 Fashion Avenue, Suite 400</p>
                      <p>Bandra West, Mumbai</p>
                      <p>Maharashtra 400050, India</p>
                      <p className="mt-2">Phone: +91 98765 43210</p>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-stone-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-stone-400" /> Payment Method
                    </h3>
                    <div className="text-stone-600 text-sm leading-relaxed">
                      <p className="font-medium text-stone-900 uppercase">{selectedOrder.paymentMethod}</p>
                      <p>Status: <span className="text-green-600 font-medium">Paid Successfully</span></p>
                    </div>
                  </div>
                </div>

                {/* Items Table */}
                <div className="mb-12">
                  <h3 className="text-sm font-bold text-stone-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Receipt className="w-4 h-4 text-stone-400" /> Order Items
                  </h3>
                  <div className="border border-stone-200 rounded-lg overflow-hidden">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-stone-50 border-b border-stone-200">
                        <tr>
                          <th className="px-6 py-4 font-medium text-stone-500 uppercase tracking-wider text-xs">Item</th>
                          <th className="px-6 py-4 font-medium text-stone-500 uppercase tracking-wider text-xs text-center">Qty</th>
                          <th className="px-6 py-4 font-medium text-stone-500 uppercase tracking-wider text-xs text-right">Price</th>
                          <th className="px-6 py-4 font-medium text-stone-500 uppercase tracking-wider text-xs text-right">Total</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100">
                        {selectedOrder.items.map(item => (
                          <tr key={item.id} className="bg-white">
                            <td className="px-6 py-4 flex items-center gap-4">
                              <img 
                                src={item.imageUrl} 
                                alt={item.name} 
                                className="w-12 h-16 object-cover bg-stone-100 rounded"
                                referrerPolicy="no-referrer"
                                onError={(e) => {
                                  e.currentTarget.src = `https://image.pollinations.ai/prompt/${encodeURIComponent((item.imageSearchKeyword || 'clothing') + ' fashion photography')}?width=150&height=200&nologo=true&seed=${Math.floor(Math.random() * 1000)}`;
                                }}
                              />
                              <div>
                                <p className="font-serif text-stone-900">{item.name}</p>
                                <p className="text-xs text-stone-500 mt-1 line-clamp-1">{item.description}</p>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-center text-stone-600">{item.quantity}</td>
                            <td className="px-6 py-4 text-right text-stone-600">₹{item.price.toLocaleString('en-IN')}</td>
                            <td className="px-6 py-4 text-right font-medium text-stone-900">₹{(item.price * item.quantity).toLocaleString('en-IN')}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Totals */}
                <div className="flex justify-end">
                  <div className="w-full max-w-sm space-y-3 text-sm">
                    <div className="flex justify-between text-stone-600">
                      <span>Subtotal</span>
                      <span>₹{selectedOrder.subtotal.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-stone-600">
                      <span>Estimated Tax (18% GST)</span>
                      <span>₹{selectedOrder.tax.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-stone-600">
                      <span>Shipping Fee</span>
                      <span>{selectedOrder.shippingFee === 0 ? 'Free' : `₹${selectedOrder.shippingFee.toLocaleString('en-IN')}`}</span>
                    </div>
                    <div className="flex justify-between items-center pt-4 border-t border-stone-200">
                      <span className="font-bold text-stone-900 uppercase tracking-widest">Total</span>
                      <span className="font-serif text-2xl text-stone-900">₹{selectedOrder.total.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>

                {/* Footer Note */}
                <div className="mt-16 pt-8 border-t border-stone-100 text-center text-stone-500 text-xs leading-relaxed">
                  <p>Thank you for shopping with VogueAI.</p>
                  <p>If you have any questions concerning this invoice, use our Concierge support.</p>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
