import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Smile, Type } from "lucide-react";

export default function Welcome() {
  const navigate = useNavigate();

  const handleChoice = (type: "emoji" | "text") => {
    // 清除之前的数据
    localStorage.clear();
    localStorage.setItem("passwordType", type);
    navigate("/create-password");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <Card className="w-full max-w-4xl p-12">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Password Experience Comparison
          </h1>
          <p className="text-xl text-gray-600">
            Choose the password type you'd like to experience: Emoji or Traditional Text
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <Card
            className="p-10 hover:shadow-xl transition-all cursor-pointer border-2 hover:border-blue-400 group"
            onClick={() => handleChoice("emoji")}
          >
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <Smile className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Emoji Password</h2>
              <p className="text-gray-600 mb-8 text-lg">
                Create your password using fun emoji symbols that are easier to remember and recognize
              </p>
              <Button className="w-full" size="lg">
                Choose Emoji
              </Button>
            </div>
          </Card>

          <Card
            className="p-10 hover:shadow-xl transition-all cursor-pointer border-2 hover:border-indigo-400 group"
            onClick={() => handleChoice("text")}
          >
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <Type className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Text Password</h2>
              <p className="text-gray-600 mb-8 text-lg">
                Create your password using traditional letters, numbers, and symbols with familiar input methods
              </p>
              <Button className="w-full" size="lg" variant="outline">
                Choose Text
              </Button>
            </div>
          </Card>
        </div>

        <div className="mt-8 text-center text-gray-500">
          <p>We'll compare the creation and login experience of both password methods</p>
        </div>
      </Card>
    </div>
  );
}
