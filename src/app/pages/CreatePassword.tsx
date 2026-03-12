import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { ArrowLeft, Check, X } from "lucide-react";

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

export default function CreatePassword() {
  const navigate = useNavigate();
  const [passwordType, setPasswordType] = useState<"emoji" | "text" | null>(null);
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [startTime, setStartTime] = useState<number>(0);

  useEffect(() => {
    const type = localStorage.getItem("passwordType") as "emoji" | "text" | null;
    if (!type) {
      navigate("/");
      return;
    }
    setPasswordType(type);
    setStartTime(Date.now());
  }, [navigate]);

  const handleEmojiClick = (emoji: string) => {
    // First fill password, then fill confirmPassword
    const passwordLength = Array.from(password).length;
    const confirmPasswordLength = Array.from(confirmPassword).length;
    
    if (passwordLength < 8) {
      setPassword(password + emoji);
      setError("");
    } else if (confirmPasswordLength < 8) {
      setConfirmPassword(confirmPassword + emoji);
      setError("");
    }
  };

  const removeLastEmoji = (isConfirm: boolean = false) => {
    if (isConfirm) {
      const chars = Array.from(confirmPassword);
      chars.pop();
      setConfirmPassword(chars.join(''));
    } else {
      const chars = Array.from(password);
      chars.pop();
      setPassword(chars.join(''));
    }
  };

  const handleSubmit = () => {
    const passwordLength = Array.from(password).length;
    const confirmPasswordLength = Array.from(confirmPassword).length;
    
    if (passwordType === "emoji" && passwordLength < 4) {
      setError("Please select at least 4 emojis");
      return;
    }

    if (passwordType === "text" && password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    const timeSpent = Math.round((Date.now() - startTime) / 1000);
    
    localStorage.setItem("password", password);
    localStorage.setItem("createTime", timeSpent.toString());
    navigate("/login");
  };

  if (!passwordType) {
    return null;
  }

  const passwordLength = Array.from(password).length;
  const confirmPasswordLength = Array.from(confirmPassword).length;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <Card className="w-full max-w-5xl p-10">
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3">
            Create {passwordType === "emoji" ? "Emoji" : "Text"} Password
          </h1>
          <p className="text-lg text-gray-600">
            {passwordType === "emoji"
              ? "Select at least 4 emojis as your password"
              : "Enter at least 6 characters as your password"}
          </p>
        </div>

        {passwordType === "text" ? (
          <div className="space-y-6">
            <div>
              <Label htmlFor="password" className="text-base">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                placeholder="Enter password"
                className="mt-2 text-lg"
              />
            </div>

            <div>
              <Label htmlFor="confirmPassword" className="text-base">Confirm Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setError("");
                }}
                placeholder="Enter password again"
                className="mt-2 text-lg"
              />
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <Label className="text-base">Create Password ({passwordLength}/8)</Label>
                <div className="mt-2 p-5 bg-gray-50 rounded-lg min-h-24 flex items-center text-4xl break-all">
                  {password || <span className="text-gray-400 text-base">Click emojis below to create password</span>}
                </div>
                {password && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeLastEmoji(false)}
                    className="mt-2"
                  >
                    Delete Last
                  </Button>
                )}
              </div>

              <div>
                <Label className="text-base">Confirm Password ({confirmPasswordLength}/8)</Label>
                <div className="mt-2 p-5 bg-gray-50 rounded-lg min-h-24 flex items-center text-4xl break-all">
                  {confirmPassword || <span className="text-gray-400 text-base">Select the same emojis to confirm</span>}
                </div>
                {confirmPassword && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeLastEmoji(true)}
                    className="mt-2"
                  >
                    Delete Last
                  </Button>
                )}
              </div>
            </div>

            <div>
              <Label className="text-base">Select Emojis</Label>
              <div className="mt-2 grid grid-cols-16 gap-2 max-h-80 overflow-y-auto p-5 bg-gray-50 rounded-lg">
                {EMOJI_OPTIONS.map((emoji, index) => (
                  <button
                    key={index}
                    onClick={() => handleEmojiClick(emoji)}
                    className="text-3xl hover:bg-white p-2 rounded transition-colors aspect-square flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed"
                    disabled={passwordLength >= 8 && confirmPasswordLength >= 8}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center text-red-700 text-base">
            <X className="w-5 h-5 mr-2 flex-shrink-0" />
            {error}
          </div>
        )}

        {password && confirmPassword && password === confirmPassword && (
          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center text-green-700 text-base">
            <Check className="w-5 h-5 mr-2 flex-shrink-0" />
            Passwords match!
          </div>
        )}

        <Button
          className="w-full mt-8 text-lg"
          size="lg"
          onClick={handleSubmit}
          disabled={!password || !confirmPassword}
        >
          Continue
        </Button>
      </Card>
    </div>
  );
}
