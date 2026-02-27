import React from 'react';
import { X, Mail, Phone, MessageSquare, MapPin } from 'lucide-react';

interface Props {
  onClose: () => void;
  onOpenChat: () => void;
}

export function SupportTeamModal({ onClose, onOpenChat }: Props) {
  const teamMembers = [
    {
      name: 'Sarah Jenkins',
      role: 'Head of Customer Experience',
      image: 'https://loremflickr.com/300/300/woman,portrait?lock=101',
      email: 'sarah@vogueai.com'
    },
    {
      name: 'Raj Patel',
      role: 'Style Consultant',
      image: 'https://loremflickr.com/300/300/man,portrait?lock=102',
      email: 'raj@vogueai.com'
    },
    {
      name: 'Priya Sharma',
      role: 'Order Support Specialist',
      image: 'https://loremflickr.com/300/300/woman,portrait?lock=103',
      email: 'priya@vogueai.com'
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="p-8 border-b border-stone-200 flex justify-between items-center sticky top-0 bg-white z-10">
          <h2 className="text-2xl font-serif italic">Our Support Team</h2>
          <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-full transition-colors text-stone-400 hover:text-stone-900">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-serif text-stone-900 mb-4">We're here to help.</h3>
            <p className="text-stone-500 leading-relaxed">
              Whether you need styling advice, have a question about your order, or just want to say hello, our dedicated support team is available 24/7 to assist you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {teamMembers.map((member, idx) => (
              <div key={idx} className="text-center group">
                <div className="relative w-32 h-32 mx-auto mb-4 overflow-hidden rounded-full">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h4 className="font-serif text-lg text-stone-900">{member.name}</h4>
                <p className="text-sm font-medium text-indigo-600 uppercase tracking-widest mt-1 mb-3">{member.role}</p>
                <a href={`mailto:${member.email}`} className="text-sm text-stone-500 hover:text-stone-900 transition-colors flex items-center justify-center gap-2">
                  <Mail className="w-4 h-4" />
                  {member.email}
                </a>
              </div>
            ))}
          </div>

          <div className="bg-stone-50 p-8 md:p-12 border border-stone-200 grid md:grid-cols-2 gap-12">
            <div>
              <h4 className="font-serif text-xl text-stone-900 mb-6">Contact Information</h4>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-stone-400 mt-1" />
                  <div>
                    <p className="font-medium text-stone-900">Phone Support</p>
                    <p className="text-stone-500 mt-1">+91 1800 123 4567</p>
                    <p className="text-xs text-stone-400 mt-1">Mon-Fri, 9am to 6pm IST</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-stone-400 mt-1" />
                  <div>
                    <p className="font-medium text-stone-900">Headquarters</p>
                    <p className="text-stone-500 mt-1">123 Fashion Avenue, Suite 400<br/>Bandra West, Mumbai<br/>Maharashtra 400050, India</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center items-center text-center bg-white p-8 border border-stone-200 shadow-sm">
              <MessageSquare className="w-8 h-8 text-indigo-600 mb-4" />
              <h4 className="font-serif text-xl text-stone-900 mb-2">Live Concierge</h4>
              <p className="text-stone-500 text-sm mb-6">
                Get instant answers from our AI-powered concierge or request to speak with a human agent.
              </p>
              <button 
                onClick={() => {
                  onClose();
                  onOpenChat();
                }}
                className="bg-stone-900 hover:bg-black text-white px-8 py-3 font-medium uppercase tracking-widest text-sm transition-colors w-full"
              >
                Start Chat
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
