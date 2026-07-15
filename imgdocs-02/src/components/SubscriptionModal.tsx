/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, Check, Crown, CreditCard, Smartphone, Sparkles, Zap, ArrowRight, ShieldCheck } from 'lucide-react';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  conversionCount: number;
}

export default function SubscriptionModal({ isOpen, onClose, conversionCount }: SubscriptionModalProps) {
  if (!isOpen) return null;

  const phoneNumber = '8112252088';
  const upiId = `${phoneNumber}@ybl`;
  const amount = '199'; // ₹199 for lifetime
  const upiString = `upi://pay?pa=${upiId}&pn=ImgDocs&am=${amount}&cu=INR&tn=ImgDocs%20Lifetime%20Access`;
  
  // URL encoded for the public QR API
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiString)}`;

  const handlePayDirect = () => {
    // Attempt redirect via PhonePe UPI link
    window.location.href = upiString;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in" id="subscription-modal-overlay">
      <div 
        className="relative w-full max-w-lg rounded-2xl bg-white p-0 shadow-2xl border border-slate-100 flex flex-col overflow-hidden max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
        id="subscription-modal-container"
      >
        {/* Banner header with gradient */}
        <div className="bg-gradient-to-r from-violet-600 via-indigo-600 to-indigo-700 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white rounded-lg p-1 transition-colors hover:bg-white/10 cursor-pointer"
            id="subscription-close-btn"
          >
            <X className="h-5 w-5" />
          </button>
          
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-amber-400 text-slate-900 text-xs font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-sm">
              <Crown className="h-3.5 w-3.5 fill-slate-900" /> Premium Pro
            </span>
            <span className="text-indigo-100 text-xs font-semibold">
              Free Limit Reached ({conversionCount}/5)
            </span>
          </div>
          
          <h3 className="text-2xl font-black tracking-tight" id="subscription-title">
            Unlock Unlimited Conversions
          </h3>
          <p className="text-indigo-100 text-sm mt-1">
            You've reached your free limit of 5 secure client-side operations. Support our platform and convert without limits!
          </p>
        </div>

        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Features checkmark grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="premium-features-list">
            <div className="flex items-start gap-2.5">
              <div className="rounded-full bg-indigo-50 p-1 text-indigo-600 mt-0.5 shrink-0">
                <Check className="h-4 w-4 stroke-[3]" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">100% Unlimited Conversions</p>
                <p className="text-xs text-slate-500">No daily caps or batch restrictions.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-2.5">
              <div className="rounded-full bg-indigo-50 p-1 text-indigo-600 mt-0.5 shrink-0">
                <Check className="h-4 w-4 stroke-[3]" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">Full Access to All 24 Tools</p>
                <p className="text-xs text-slate-500">Includes Merge, Protect, Sign, OCR & more.</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <div className="rounded-full bg-indigo-50 p-1 text-indigo-600 mt-0.5 shrink-0">
                <Check className="h-4 w-4 stroke-[3]" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">High-Fidelity PDF Output</p>
                <p className="text-xs text-slate-500">No watermarks, full resolution vector quality.</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <div className="rounded-full bg-indigo-50 p-1 text-indigo-600 mt-0.5 shrink-0">
                <Check className="h-4 w-4 stroke-[3]" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">Local Browser Security</p>
                <p className="text-xs text-slate-500">Absolute privacy. Zero cloud uploads.</p>
              </div>
            </div>
          </div>

          {/* Pricing Highlight Card */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Lifetime Pro Access</p>
              <h4 className="text-2xl font-black text-slate-900 mt-0.5">
                ₹199 <span className="text-sm font-normal text-slate-500">one-time payment</span>
              </h4>
            </div>
            <div className="bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 shrink-0">
              <Zap className="h-3.5 w-3.5 fill-indigo-700" /> Best Value Pack
            </div>
          </div>

          {/* Payment Options Grid (Desktop QR + Mobile Pay Link) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            {/* Desktop Option: QR Code */}
            <div className="md:col-span-5 flex flex-col items-center justify-center p-3 border border-dashed border-slate-200 rounded-xl bg-slate-50">
              <img 
                src={qrCodeUrl} 
                alt="Scan with PhonePe" 
                className="w-36 h-36 border border-white shadow-md rounded-lg"
                referrerPolicy="no-referrer"
              />
              <p className="text-[10px] text-slate-500 font-bold mt-2 text-center flex items-center gap-1 justify-center">
                <Zap className="h-3 w-3 text-indigo-600 fill-indigo-600" /> Scan with PhonePe / UPI
              </p>
            </div>

            {/* Mobile / Direct Pay Details */}
            <div className="md:col-span-7 space-y-4">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-slate-500">PAY TO UPI / PHONE NO.</p>
                <div className="p-3 bg-indigo-50/50 rounded-lg border border-indigo-100 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-indigo-800 font-semibold">PhonePe UPI ID</p>
                    <p className="text-sm font-bold text-slate-900">{upiId}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-indigo-800 font-semibold">Phone Number</p>
                    <p className="text-sm font-bold text-slate-900">{phoneNumber}</p>
                  </div>
                </div>
              </div>

              {/* Direct Pay Action Button */}
              <button
                onClick={handlePayDirect}
                className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-all transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer text-sm"
              >
                <Smartphone className="h-4 w-4" /> Pay with PhonePe App <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer info banner */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <p className="flex items-center gap-1 font-semibold">
            <ShieldCheck className="h-4 w-4 text-emerald-600" /> Secured Transaction via UPI
          </p>
          <p>Support: {phoneNumber}</p>
        </div>
      </div>
    </div>
  );
}
