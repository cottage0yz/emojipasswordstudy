import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { ArrowLeft, Lock } from "lucide-react";

const EMOJI_CATEGORIES = {
  smileys: ["😀", "😃", "😄", "😁", "😊", "😇", "🙂", "🙃", "😉", "😌", "😍", "🥰", "😘", "😗", "😙", "😚", "😋", "😛", "😝", "😜", "🤪", "🤨", "🧐", "🤓"],
  emotions: ["😎", "🥳", "😏", "😒", "😞", "😔", "😟", "😕", "🙁", "☹️", "😣", "😖", "😫", "😩", "🥺", "😢", "😭", "😤", "😠", "😡", "🤬", "🤯", "😳", "🥵"],
  animals: ["🐶", "🐱", "🐭", "🐹", "🐰", "🦊", "🐻", "🐼", "🐨", "🐯", "🦁", "🐮", "🐷", "🐸", "🐵", "🐔", "🐧", "🐦", "🐤", "🦆", "🦅", "🦉", "🦇", "🐺"],
  food: ["🍎", "🍊", "🍋", "🍌", "🍉", "🍇", "🍓", "🍒", "🍑", "🥝", "🍕", "🍔", "🍟", "🌭", "🍿", "🍩", "🍪", "🎂", "🍰", "🧁", "🍫", "🍬", "🍭", "🍮"],
  activities: ["⚽", "🏀", "🏈", "⚾", "🎾", "🏐", "🏉", "🎱", "🏓", "🏸", "🏒", "🏑", "🥊", "🥋", "🎯", "⛳", "🎮", "🎲", "🎸", "🎹", "🎺", "🎻", "🎭", "🎪"],
  objects: ["⌚", "📱", "💻", "⌨️", "🖱️", "🖥️", "🖨️", "📷", "📹", "🎥", "📞", "☎️", "📟", "📠", "📺", "📻", "🎙️", "⏰", "⏲️", "⏱️", "🕰️", "⌛", "⏳", "💡"],
  symbols: ["❤️", "💛", "💚", "💙", "💜", "🖤", "🤍", "🤎", "💔", "❣️", "💕", "💞", "💓", "💗", "💖", "💘", "💝", "⭐", "🌟", "✨", "💫", "🔥", "💧", "🌈"],
  nature: ["🌸", "🌺", "🌻", "🌷", "🌹", "🥀", "🌼", "🌴", "🌳", "🌲", "🌱", "🍀", "🍁", "🍂", "🌿", "🌾", "🌵", "☀️", "🌙", "⭐", "⛅", "⛈️", "🌤️", "🌈"]
};

const EMOJI_OPTIONS = Object.values(EMOJI_CATEGORIES).flat();

export default function Login() {
  const navigate = useNavigate();
  const [passwordType, setPasswordType] = useState<"emoji" | "text" | null>(null);
  const [savedPassword, setSavedPassword] = useState<string>("");
  const [inputPassword, setInputPassword] = useState<string>("");
  const [attempts, setAttempts] = useState<number>(0);
  const [error, setError] = useState<string>("");
  const [startTime, setStartTime] = useState<number>(0);

  useEffect(() => {
    const type = localStorage.getItem("passwordType") as "emoji" | "text" | null;
    const password = localStorage.getItem("password");
    
    if (!type || !password) {
      navigate("/");
      return;
    }
    
    setPasswordType(type);
    setSavedPassword(password);
    setStartTime(Date.now());
  }, [navigate]);

  const handleEmojiClick = (emoji: string) => {
    const inputLength = Array.from(inputPassword).length;
    if (inputLength < 8) {
      setInputPassword(inputPassword + emoji);
      setError("");
    }
  };

  const removeLastEmoji = () => {
    const chars = Array.from(inputPassword);
    chars.pop();
    setInputPassword(chars.join(''));
  };

  const handleLogin = () => {
    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (inputPassword === savedPassword) {
      const timeSpent = Math.round((Date.now() - startTime) / 1000);
      localStorage.setItem("loginTime", timeSpent.toString());
      localStorage.setItem("loginAttempts", newAttempts.toString());
      navigate("/result");
    } else {
      setError("Incorrect password, please try again");
      setInputPassword("");
    }
  };

  if (!passwordType) {
    return null;
  }

  const inputLength = Array.from(inputPassword).length;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <Card className="w-full max-w-5xl p-10">
        <Button
          variant="ghost"
          onClick={() => navigate("/create-password")}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <div className="text-center mb-10">
          <div className="w-20 h-20 mx-auto mb-5 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
            <Lock className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-3">Login</h1>
          <p className="text-lg text-gray-600">
            Enter the {passwordType === "emoji" ? "emoji" : "text"} password you just created
          </p>
        </div>

        {passwordType === "text" ? (
          <div className="space-y-6">
            <div>
              <Label htmlFor="password" className="text-base">Password</Label>
              <Input
                id="password"
                type="password"
                value={inputPassword}
                onChange={(e) => {
                  setInputPassword(e.target.value);
                  setError("");
                }}
                placeholder="Enter password"
                className="mt-2 text-lg"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && inputPassword) {
                    handleLogin();
                  }
                }}
              />
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <Label className="text-base">Enter Password ({inputLength}/8)</Label>
              <div className="mt-2 p-5 bg-gray-50 rounded-lg min-h-24 flex items-center text-4xl break-all">
                {inputPassword || <span className="text-gray-400 text-base">Click emojis below to enter password</span>}
              </div>
              {inputPassword && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={removeLastEmoji}
                  className="mt-2"
                >
                  Delete Last
                </Button>
              )}
            </div>

            <div>
              <Label className="text-base">Select Emojis</Label>
              <div className="mt-2 grid grid-cols-16 gap-2 max-h-80 overflow-y-auto p-5 bg-gray-50 rounded-lg">
                {EMOJI_OPTIONS.map((emoji, index) => (
                  <button
                    key={index}
                    onClick={() => handleEmojiClick(emoji)}
                    className="text-3xl hover:bg-white p-2 rounded transition-colors aspect-square flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed"
                    disabled={inputLength >= 8}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-base">
            {error}
          </div>
        )}

        {attempts > 0 && (
          <div className="mt-4 text-base text-gray-600 text-center">
            Attempts: {attempts}
          </div>
        )}

        <Button
          className="w-full mt-8 text-lg"
          size="lg"
          onClick={handleLogin}
          disabled={!inputPassword}
        >
          Login
        </Button>
      </Card>
    </div>
  );
}
