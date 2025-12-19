import React from 'react';
import * as Icons from 'lucide-react';

const PrintReceipt = ({ order }) => {
  const DownloadIcon = Icons?.Download || Icons.HelpCircle;
  const PrinterIcon = Icons?.Printer || Icons.HelpCircle;
  const ShareIcon = Icons?.Share2 || Icons.HelpCircle;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const receiptContent = `
      GAMESTORE - ORDER RECEIPT
      Order ID: #${order.id}
      Date: ${new Date(order.date).toLocaleDateString()}
      Payment Method: ${order.paymentMethod}
      
      Items:
      ${order.items.map(item => `${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`).join('\n')}
      
      Total: $${order.total.toFixed(2)}
      
      Thank you for your purchase!
    `;
    
    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `receipt-${order.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'GameStore Order Receipt',
          text: `Order #${order.id} - Total: $${order.total.toFixed(2)}`,
          url: window.location.href
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10">
      <h3 className="text-lg font-semibold text-white mb-4">Actions</h3>
      
      <div className="space-y-3">
        <button
          onClick={handlePrint}
          className="w-full py-3 bg-white/10 hover:bg-white/20 text-white font-medium rounded-xl transition-all border border-white/20 flex items-center justify-center space-x-2"
        >
          <PrinterIcon className="w-5 h-5" />
          <span>Print Receipt</span>
        </button>
        
        <button
          onClick={handleDownload}
          className="w-full py-3 bg-white/10 hover:bg-white/20 text-white font-medium rounded-xl transition-all border border-white/20 flex items-center justify-center space-x-2"
        >
          <DownloadIcon className="w-5 h-5" />
          <span>Download Receipt</span>
        </button>
        
        <button
          onClick={handleShare}
          className="w-full py-3 bg-white/10 hover:bg-white/20 text-white font-medium rounded-xl transition-all border border-white/20 flex items-center justify-center space-x-2"
        >
          <ShareIcon className="w-5 h-5" />
          <span>Share Receipt</span>
        </button>
      </div>
      
      <div className="mt-6 p-4 bg-purple-500/10 rounded-lg border border-purple-500/20">
        <p className="text-purple-400 text-sm text-center">
          📧 A copy of this receipt has been sent to your email
        </p>
      </div>
    </div>
  );
};

export default PrintReceipt;