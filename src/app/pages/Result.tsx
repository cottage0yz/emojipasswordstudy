import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { CheckCircle2, Clock, MousePointerClick, RefreshCw } from "lucide-react";

export default function Result() {
  const navigate = useNavigate();
  const [data, setData] = useState<{
    passwordType: "emoji" | "text";
    createTime: number;
    loginTime: number;
    loginAttempts: number;
  } | null>(null);

  useEffect(() => {
    const passwordType = localStorage.getItem("passwordType") as "emoji" | "text";
    const createTime = parseInt(localStorage.getItem("createTime") || "0");
    const loginTime = parseInt(localStorage.getItem("loginTime") || "0");
    const loginAttempts = parseInt(localStorage.getItem("loginAttempts") || "0");

    if (!passwordType || !createTime || !loginTime) {
      navigate("/");
      return;
    }

    setData({
      passwordType,
      createTime,
      loginTime,
      loginAttempts,
    });
  }, [navigate]);

  const handleRestart = () => {
    localStorage.clear();
    navigate("/");
  };

  if (!data) {
    return null;
  }

  const totalTime = data.createTime + data.loginTime;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <Card className="w-full max-w-4xl p-10">
        <div className="text-center mb-10">
          <div className="w-24 h-24 mx-auto mb-5 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-3">Login Successful!</h1>
          <p className="text-lg text-gray-600">
            You successfully logged in using {data.passwordType === "emoji" ? "emoji" : "text"} password
          </p>
        </div>

        <div className="grid grid-cols-4 gap-6 mb-10">
          <Card className="p-6 bg-gradient-to-r from-blue-50 to-blue-100">
            <div className="text-center">
              <div className="w-14 h-14 mx-auto mb-3 bg-blue-500 rounded-full flex items-center justify-center">
                <Clock className="w-7 h-7 text-white" />
              </div>
              <p className="text-sm text-gray-600 mb-1">Creation Time</p>
              <p className="text-3xl font-bold">{data.createTime}s</p>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-r from-indigo-50 to-indigo-100">
            <div className="text-center">
              <div className="w-14 h-14 mx-auto mb-3 bg-indigo-500 rounded-full flex items-center justify-center">
                <Clock className="w-7 h-7 text-white" />
              </div>
              <p className="text-sm text-gray-600 mb-1">Login Time</p>
              <p className="text-3xl font-bold">{data.loginTime}s</p>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-r from-purple-50 to-purple-100">
            <div className="text-center">
              <div className="w-14 h-14 mx-auto mb-3 bg-purple-500 rounded-full flex items-center justify-center">
                <MousePointerClick className="w-7 h-7 text-white" />
              </div>
              <p className="text-sm text-gray-600 mb-1">Attempts</p>
              <p className="text-3xl font-bold">{data.loginAttempts}</p>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-r from-green-50 to-emerald-100">
            <div className="text-center">
              <div className="w-14 h-14 mx-auto mb-3 bg-green-500 rounded-full flex items-center justify-center">
                <Clock className="w-7 h-7 text-white" />
              </div>
              <p className="text-sm text-gray-600 mb-1">Total Time</p>
              <p className="text-3xl font-bold">{totalTime}s</p>
            </div>
          </Card>
        </div>

        

        <Button
          className="w-full text-lg"
          size="lg"
          onClick={handleRestart}
        >
          <RefreshCw className="w-5 h-5 mr-2" />
          Try Another Password Type
        </Button>
      </Card>
    </div>
  );
}
