// ...existing code...
"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";
import { Bell, Heart, Mail, Sun, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { AvatarFallback } from "@radix-ui/react-avatar";
import { Badge } from "@/components/ui/badge";
// ...existing code...

const page = () => {
  const [isDark, setIsDark] = useState<boolean>(false);

  useEffect(() => {
    // анх хэлбэрийг localStorage эсвэл system preference-аас тогтооно
    const saved = localStorage.getItem("theme");
    if (saved) {
      setIsDark(saved === "dark");
      document.documentElement.classList.toggle("dark", saved === "dark");
    } else {
      const prefersDark =
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches;
      setIsDark(prefersDark);
      document.documentElement.classList.toggle("dark", prefersDark);
    }
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    localStorage.setItem("theme", next ? "dark" : "light");
    document.documentElement.classList.toggle("dark", next);
  };

  return (
    <div className="flex flex-col w-full space-y-4 px-4">
      <div className="text-center mt-10">
        <h1 className="text-4xl font-bold">shadcn/ui Component Showcase</h1>
        <p className="mt-2 text-lg text-gray-400">
          A collection of beautifully designed components built with Radix UI
          and Tailwind CSS
        </p>
      </div>

      {/* ...existing code... */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 ">
        <Card className="p-4">
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className=" text-sm text-gray-500">Adjust your preferences</p>

          <div className="flex items-center justify-between mt-4">
            <p>Dark Mode</p>
            <Button variant="outline" onClick={toggleTheme}>
              <Sun className="mr-2 h-4 w-4" />
              {isDark ? "Light" : "Dark"}
            </Button>
          </div>

          <div className="flex items-center justify-between mt-4">
            <p>Email Notifications</p>
            <Button variant="outline">
              <Mail className="mr-2 h-4 w-4" />
              Toggle
            </Button>
          </div>
        </Card>

        {/* ...existing code... */}
      </div>
    </div>
  );
};

export default page;
