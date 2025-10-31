import React, { useState } from "react";

function App() {
  const [amount, setAmount] = useState("");
  const [showPrompt, setShowPrompt] = useState(false);
  const [pin, setPin] = useState("");
  const [receipt, setReceipt] = useState(null);

  const handleSubmit = () => {
    if (!amount || amount <= 0) {
      alert("Enter a valid amount");
      return;
    }
    setShowPrompt(true);
  };

  const confirmPayment = () => {
    const fakeTransactionId = "MP" + Math.floor(100000 + Math.random() * 900000);
    const date = new Date().toLocaleString();

    setReceipt({
      id: fakeTransactionId,
      amount,
      date,
    });

    setShowPrompt(false);
    setPin("");
    setAmount("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 to-purple-800 p-5">
      <header className="bg-gradient-to-r from-green-600 to-green-700 text-white py-10 px-5 mb-12 rounded-b-3xl shadow-2xl">
        <h1 className="text-4xl font-bold mb-2">💳 SuperMart M-PESA Pay</h1>
        <p className="text-lg opacity-90">Cashier Payment Prompt System</p>
      </header>

      <div className="max-w-md mx-auto">
        {!receipt && (
          <div className="bg-white rounded-2xl shadow-2xl p-8 hover:shadow-3xl transition-all duration-300 hover:-translate-y-1">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Enter Amount</h3>
            <label className="block text-sm font-semibold text-gray-600 mb-2 text-left">
              Total Amount (Ksh):
            </label>
            <input
              type="number"
              placeholder="e.g. 1540"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-4 py-3 text-lg border-2 border-gray-200 rounded-xl mb-6 focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all"
            />
            <button 
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:from-green-600 hover:to-green-500 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 uppercase tracking-wide"
            >
              Prompt Customer
            </button>
          </div>
        )}

        {showPrompt && (
          <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn">
            <div className="bg-white rounded-2xl p-10 w-11/12 max-w-sm shadow-2xl animate-slideUp">
              <h3 className="text-2xl font-bold text-green-600 mb-2">M-PESA Payment</h3>
              <p className="text-gray-600 mb-1 text-lg">Pay <span className="font-bold text-gray-800">Ksh {amount}</span></p>
              <p className="text-gray-500 mb-6 text-sm">Enter your M-PESA PIN to confirm</p>
              <input
                type="password"
                maxLength="4"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="••••"
                className="w-11/12 mx-auto block px-4 py-3 text-2xl text-center border-2 border-gray-200 rounded-xl mb-6 font-semibold tracking-widest focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all"
              />
              <div className="flex gap-3">
                <button 
                  onClick={confirmPayment}
                  className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:from-green-600 hover:to-green-500 hover:shadow-xl hover:-translate-y-0.5 transition-all"
                >
                  Confirm
                </button>
                <button 
                  onClick={() => setShowPrompt(false)}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {receipt && (
          <div className="bg-white rounded-2xl shadow-2xl p-10 text-center animate-slideUp">
            <div className="text-6xl mb-4">✅</div>
            <h2 className="text-3xl font-bold text-green-600 mb-6">Payment Successful</h2>
            <div className="text-5xl font-bold text-gray-800 my-6">Ksh {receipt.amount}</div>
            <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-2">
              <p className="text-gray-600"><strong className="text-gray-800">Transaction ID:</strong> {receipt.id}</p>
              <p className="text-gray-600"><strong className="text-gray-800">Date:</strong> {receipt.date}</p>
            </div>
            <button 
              onClick={() => setReceipt(null)}
              className="bg-gradient-to-r from-purple-500 to-purple-700 text-white py-4 px-8 rounded-xl font-semibold shadow-lg hover:from-purple-600 hover:to-purple-800 hover:shadow-xl hover:-translate-y-0.5 transition-all"
            >
              New Payment
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(50px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease;
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease;
        }
      `}</style>
    </div>
  );
}

export default App;