"use client";

import { useEffect, useState } from "react";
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
import { Bell, Heart, Mail, Star, Sun, User } from "lucide-react";
import React from "react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { AvatarFallback } from "@radix-ui/react-avatar";
import { Badge } from "@/components/ui/badge";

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
    <div className="flex flex-col w-full space-y-4  px-10 ">
      <div className="text-center mt-10">
        <h1 className="text-4xl font-bold">shadcn/ui Component Showcase</h1>
        <p className="mt-2 text-lg text-gray-400">
          A collection of beautifully designed components built with Radix UI
          and Tailwind CSS
        </p>
      </div>
      <Card className="mt-4 px-5">
        <h1 className="text-2xl font-bold">Buttons</h1>
        <p className="mt-2 text-sm text-gray-500">
          Different button variants and sizes
        </p>
        <div className="flex flex-wrap">
          <Button variant="default" className="m-2">
            Default Button
          </Button>
          <Button variant="secondary" className="m-2">
            Secondary
          </Button>
          <Button variant="destructive" className="m-2">
            Destructive Button
          </Button>
          <Button variant="outline" className="m-2">
            Outline Button
          </Button>
          <Button variant="ghost" className="m-2">
            Ghost Button
          </Button>
          <Button variant="link" className="m-2">
            Link Button
          </Button>
          <Button size="sm" className="m-2">
            Small Button
          </Button>
          <Button size="lg" className="m-2">
            Large Button
          </Button>
          <Button disabled className="m-2">
            Disabled Button
          </Button>
          <Button>
            <Mail className="mr-2 h-4 w-4" />
            Button with Icon
          </Button>
        </div>
      </Card>
      <Card className="mt-4 px-5">
        <h1 className="text-2xl font-bold">Dialog</h1>
        <p className="mt-2 text-lg text-gray-400">A modal dialog component</p>
        <Dialog>
          <DialogTrigger className=" border-2 bg-black text-white px-4 py-2 rounded-md mt-4 w-40">
            Open Dialog
          </DialogTrigger>
          <DialogPortal>
            <DialogOverlay className="fixed inset-0 bg-black/50" />
            <DialogContent className="">
              <DialogHeader>
                <DialogTitle>Edit Profile</DialogTitle>
                <DialogDescription>
                  Make changes to your profile here. Click save when youre done.
                </DialogDescription>
              </DialogHeader>
              <p>Name:</p>
              <Input placeholder="Enter your name" />
              <p>Email:</p>
              <Input placeholder="Enter your email" />
              <DialogFooter>
                <DialogClose>
                  <DialogTrigger className="border-2 bg-black text-white px-4 py-2 rounded-md mt-4 w-40">
                    Save changes
                  </DialogTrigger>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </DialogPortal>
        </Dialog>
      </Card>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4 ">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">User profile</h1>
            <Badge className="mt-2">Pro</Badge>
          </div>
          <p className=" text-sm text-gray-500">Manage your account settings</p>
          <div className="flex items-center space-x-4 mt-4">
            <Avatar>
              <AvatarImage src="https://avatars.githubusercontent.com/u/124599?v=4" />
              <AvatarFallback>A</AvatarFallback>
            </Avatar>
            <span>
              <p className="font-bold">Ts Diatoro</p>
              <p className="text-sm text-gray-500">Diatoro@example.com</p>
            </span>
          </div>
          <Button className="mt-4 w-full">
            <User />
            Follow
          </Button>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <p className="font-bold text-xl">Notifications</p>
            <Badge className="mt-2 bg-red-500">5 New</Badge>
          </div>
          <p>You have unread notifications</p>
          <div className="flex items-center space-x-4">
            <Bell className="text-blue-500" />
            <div>
              <p className="font-bold">New message received</p>
              <p className="text-sm text-gray-500">2 minutes ago</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Heart className="text-red-500" />
            <div>
              <p className="font-bold">Someone liked your post</p>
              <p className="text-sm text-gray-500">1 hour ago</p>
            </div>
          </div>
          <Button className="mt-4 flex items-center">
            <Mail />
            View All
          </Button>
        </Card>
        <Card className="p-4 flex gap-3">
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className=" text-sm text-gray-500">Adjust your preferences</p>
          <div className="flex items-center justify-between ">
            <p className="font-bold">Dark Mode</p>
            <Button variant="outline" onClick={toggleTheme}>
              <Sun className="mr-2 h-4 w-4 text-yellow-400" />
              {isDark ? "Light" : "Dark"}
            </Button>
          </div>
          <p className="font-bold">Username:</p>
          <Input placeholder="Enter your username" className="" />
          <p className="font-bold">Password:</p>
          <Input placeholder="Enter your password" type="password" />
          <Button className="">Save Settings</Button>
        </Card>
      </div>
      <Card className="mt-4 px-5">
        <h1 className="text-2xl font-bold">Badges</h1>
        <p className="mt-2 text-sm text-gray-500">Different badge styles</p>
        <div className="flex flex-wrap items-center">
          <Badge className="m-2">Default Badge</Badge>
          <Badge variant="secondary" className="m-2">
            Secondary
          </Badge>
          <Badge variant="destructive" className="m-2">
            Destructive
          </Badge>
          <Badge variant="outline" className="m-2">
            Outline
          </Badge>
          <Badge className="m-2 bg-green-500 text-white">
            <Star />
            Featured
          </Badge>
          <Badge className="m-2 bg-blue-500 text-white">New</Badge>
          <Badge className="m-2 bg-purple-500 text-white">Premium</Badge>
        </div>
      </Card>
      <Card className="mt-4 px-5">
        <h1 className="text-2xl font-bold">Avatars</h1>
        <p className=" text-sm text-gray-500">
          User profile pictures and fallbacks
        </p>
        <div className="flex flex-wrap items-center">
          <Avatar className=" size-20">
            <AvatarImage
              src={
                "https://raw.githubusercontent.com/multiavatar/Multiavatar/main/logo.png?v=001"
              }
              className=""
            />
            <AvatarFallback>TS</AvatarFallback>
          </Avatar>
          <Avatar className=" size-20 mx-10">
            <Sun className="size-20 text-yellow-500 " />
          </Avatar>
          <button></button>
        </div>
      </Card>
    </div>
  );
};

export default page;
