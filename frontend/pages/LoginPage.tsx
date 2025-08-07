import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../hooks/useAppContext";

const LoginPage: React.FC = () => {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1); // 1 for phone, 2 for OTP
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAppContext();
  const navigate = useNavigate();

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(`Sending OTP to ${phone}`);
    // In a real app, this would trigger Firebase Auth to send an OTP.
    // For now, we just move to the next step.
    setStep(2);
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const success = await login({ phone, otp }, "user");
    setIsLoading(false);
    if (success) {
      navigate("/profile");
    }
  };

  return (
    <div className="flex justify-center items-center py-12">
      <div className="w-full max-w-md bg-surface p-8 rounded-xl shadow-lg">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-on-surface">Welcome Back</h1>
          <p className="text-muted">Login to continue your organic journey.</p>
        </div>

        {step === 1 ? (
          <form onSubmit={handleSendOtp} className="space-y-6">
            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-muted mb-1"
              >
                Phone Number
              </label>
              <div className="relative">
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter your 10-digit phone number"
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-primary text-on-primary py-3 rounded-md font-semibold hover:bg-primary-dark transition-colors"
            >
              Send OTP
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-6">
            <div>
              <label
                htmlFor="otp"
                className="block text-sm font-medium text-muted mb-1"
              >
                Enter OTP
              </label>
              <p className="text-sm text-muted mb-2">
                An OTP was sent to {phone}.{" "}
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-primary font-medium"
                >
                  Change
                </button>
              </p>
              <input
                id="otp"
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="6-digit code"
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                maxLength={6}
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-primary text-on-primary py-3 rounded-md font-semibold hover:bg-primary-dark transition-colors flex items-center justify-center"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                "Verify & Login"
              )}
            </button>
          </form>
        )}
        <div className="mt-6 text-center">
          <p className="text-sm text-muted">
            For administrative access,{" "}
            <a
              href="#/admin/login"
              className="font-medium text-primary hover:underline"
            >
              login here
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
