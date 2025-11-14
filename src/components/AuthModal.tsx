import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AuthModal = ({ isOpen, onClose }: AuthModalProps) => {
  const { toast } = useToast();
  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    password: "",
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signupData.name || !signupData.email || !signupData.phone || !signupData.password) {
      toast({
        title: "Error",
        description: "Please fill all required fields",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Success!",
      description: "Registration successful. Check your email for confirmation.",
    });
    onClose();
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginData.email || !loginData.password) {
      toast({
        title: "Error",
        description: "Please enter email and password",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Welcome back!",
      description: "Login successful",
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-black border-2 border-gold max-w-md">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold text-center">
            <span className="gold-gradient bg-clip-text text-transparent text-glow">
              Join Ignitia 2K26
            </span>
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="signup" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-muted">
            <TabsTrigger value="signup" className="data-[state=active]:bg-gold data-[state=active]:text-black">
              Sign Up
            </TabsTrigger>
            <TabsTrigger value="login" className="data-[state=active]:bg-gold data-[state=active]:text-black">
              Login
            </TabsTrigger>
          </TabsList>

          <TabsContent value="signup">
            <motion.form
              onSubmit={handleSignup}
              className="space-y-4 mt-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="space-y-2">
                <Label htmlFor="name" className="text-gold">Full Name *</Label>
                <Input
                  id="name"
                  placeholder="John Doe"
                  value={signupData.name}
                  onChange={(e) => setSignupData({ ...signupData, name: e.target.value })}
                  className="bg-muted border-gold/30 focus:border-gold"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-gold">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  value={signupData.email}
                  onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                  className="bg-muted border-gold/30 focus:border-gold"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-gold">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={signupData.phone}
                  onChange={(e) => setSignupData({ ...signupData, phone: e.target.value })}
                  className="bg-muted border-gold/30 focus:border-gold"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="college" className="text-gold">College Name</Label>
                <Input
                  id="college"
                  placeholder="Your College"
                  value={signupData.college}
                  onChange={(e) => setSignupData({ ...signupData, college: e.target.value })}
                  className="bg-muted border-gold/30 focus:border-gold"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-password" className="text-gold">Password *</Label>
                <Input
                  id="signup-password"
                  type="password"
                  placeholder="••••••••"
                  value={signupData.password}
                  onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                  className="bg-muted border-gold/30 focus:border-gold"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gold text-black hover:bg-gold-light border-glow font-semibold"
              >
                Create Account
              </Button>
            </motion.form>
          </TabsContent>

          <TabsContent value="login">
            <motion.form
              onSubmit={handleLogin}
              className="space-y-4 mt-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="space-y-2">
                <Label htmlFor="login-email" className="text-gold">Email</Label>
                <Input
                  id="login-email"
                  type="email"
                  placeholder="john@example.com"
                  value={loginData.email}
                  onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                  className="bg-muted border-gold/30 focus:border-gold"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="login-password" className="text-gold">Password</Label>
                <Input
                  id="login-password"
                  type="password"
                  placeholder="••••••••"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  className="bg-muted border-gold/30 focus:border-gold"
                  required
                />
              </div>

              <div className="text-right">
                <a href="#" className="text-sm text-gold hover:text-gold-light">
                  Forgot password?
                </a>
              </div>

              <Button
                type="submit"
                className="w-full bg-gold text-black hover:bg-gold-light border-glow font-semibold"
              >
                Login
              </Button>
            </motion.form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default AuthModal;
