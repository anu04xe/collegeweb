import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { motion } from "framer-motion";
import { QrCode, IndianRupee, Calendar, MapPin } from "lucide-react";

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RegistrationModal = ({ isOpen, onClose }: RegistrationModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-black border-2 border-gold max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold text-center">
            <span className="gold-gradient bg-clip-text text-transparent text-glow">
              Event Registration
            </span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 p-4">
          {/* QR Code Section */}
          <motion.div
            className="premium-card p-6 rounded-lg text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-center mb-4">
              <QrCode className="w-6 h-6 text-gold mr-2" />
              <h3 className="text-xl font-semibold text-gold">Scan to Pay</h3>
            </div>
            
            <div className="bg-white p-4 rounded-lg inline-block mb-4">
              <div className="w-48 h-48 bg-gradient-to-br from-black via-gray-800 to-black flex items-center justify-center">
                <QrCode className="w-32 h-32 text-gold" />
              </div>
            </div>

            <div className="text-center">
              <p className="text-muted-foreground mb-2">UPI ID</p>
              <p className="text-gold font-mono text-lg">ignitia2k26@upi</p>
            </div>
          </motion.div>

          {/* Payment Details */}
          <motion.div
            className="premium-card p-6 rounded-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-xl font-semibold text-gold mb-4 flex items-center">
              <IndianRupee className="w-5 h-5 mr-2" />
              Payment Details
            </h3>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center border-b border-gold/30 pb-2">
                <span className="text-muted-foreground">Registration Fee</span>
                <span className="text-foreground font-semibold">₹500</span>
              </div>
              <div className="flex justify-between items-center border-b border-gold/30 pb-2">
                <span className="text-muted-foreground">All Events Access</span>
                <span className="text-gold font-semibold">✓ Included</span>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-gold font-bold">Total Amount</span>
                <span className="text-gold font-bold text-2xl">₹500</span>
              </div>
            </div>
          </motion.div>

          {/* Instructions */}
          <motion.div
            className="premium-card p-6 rounded-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h3 className="text-xl font-semibold text-gold mb-4">Instructions</h3>
            
            <ol className="space-y-3 text-muted-foreground list-decimal list-inside">
              <li>Scan the QR code or use the UPI ID to make the payment</li>
              <li>Take a screenshot of the payment confirmation</li>
              <li>Send the screenshot to <span className="text-gold">registration@ignitia2k26.com</span></li>
              <li>Include your name, college ID, and contact number</li>
              <li>You'll receive a confirmation email within 24 hours</li>
            </ol>
          </motion.div>

          {/* Event Info */}
          <motion.div
            className="border-2 border-gold/30 rounded-lg p-4 flex items-center justify-around"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <div className="text-center">
              <Calendar className="w-6 h-6 text-gold mx-auto mb-2" />
              <p className="text-xs text-muted-foreground">Event Date</p>
              <p className="text-foreground font-semibold">March 15, 2026</p>
            </div>
            <div className="h-12 w-px bg-gold/30" />
            <div className="text-center">
              <MapPin className="w-6 h-6 text-gold mx-auto mb-2" />
              <p className="text-xs text-muted-foreground">Venue</p>
              <p className="text-foreground font-semibold">College Campus</p>
            </div>
          </motion.div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default RegistrationModal;
