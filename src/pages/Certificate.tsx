import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Download } from "lucide-react";

const Certificate = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold gradient-text mb-8 text-center">
            Download Your Certificate
          </h1>
          
          <Card className="bg-card border-border p-8">
            {/* Certificate Preview */}
            <div className="bg-[linear-gradient(to_right,hsl(0_0%_20%)_0%,hsl(0_0%_13%)_51%,hsl(0_0%_0%)_100%)] rounded-sm shadow-[0_0_8px_hsl(0_0%_2%)] p-12 mb-6 text-center">
              <div className="border-2 border-bappam-yellow p-8 rounded">
                <h2 className="text-2xl font-bold gradient-text mb-4">
                  Certificate of Completion
                </h2>
                <p className="text-foreground mb-4">This certifies that</p>
                <h3 className="text-3xl font-bold text-foreground mb-4">Student Name</h3>
                <p className="text-foreground mb-4">has successfully completed</p>
                <h4 className="text-xl font-bold gradient-text mb-6">
                  Introduction to Ethical Hacking
                </h4>
                <p className="text-sm text-muted-foreground">Certificate ID: CERT-2025-001</p>
              </div>
            </div>
            
            {/* Download Button */}
            <div className="text-center">
              <Button 
                size="lg"
                className="bg-bappam-yellow text-black hover:bg-bappam-yellow/90 gap-2"
              >
                <Download className="h-5 w-5" />
                Download Certificate
              </Button>
              <p className="text-sm text-muted-foreground mt-4">
                Your certificate will be downloaded as a PDF file
              </p>
            </div>
          </Card>
        </div>
      </div>
      
      <footer className="text-center py-8 text-muted-foreground text-sm border-t border-border mt-16">
        © 2025 ibomma.edu. All rights reserved.
      </footer>
    </div>
  );
};

export default Certificate;
