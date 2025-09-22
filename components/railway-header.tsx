"use client"

import { Bell, Search, User, Sun, Moon, Monitor, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { useTheme } from "next-themes"
import { AnimatePresence, motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { useState } from "react"

function IndianRailwaysLogo({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <img src="./railways-logo.png" alt="logo" />
    </div>
  )
}

export function RailwayHeader({ navToTrains }: { navToTrains: () => void }) {
  const { theme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)

  return (
    <motion.header
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed top-0 right-0 left-0 md:left-80 h-16 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border z-40"
    >
      <div className="flex items-center justify-between h-full px-6">
        <div className="flex items-center gap-4">
          <div className="md:hidden flex items-center gap-2">
            <IndianRailwaysLogo className="w-8 h-8" />
            <div>
              <div className="text-sm font-semibold text-foreground">भारतीय रेल</div>
              <div className="text-xs text-muted-foreground">Traffic Control</div>
            </div>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-md" onClick={navToTrains}>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search trains, stations..." className="pl-10 bg-muted/50" />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">

          <Button variant='ghost' size='sm' className="w-9 h-9 cursor-pointer" onClick={() => setTheme(theme == "light" ? "dark" : "light")}>
            {theme == "light" ? <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" /> : <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />}


          </Button>

          {/* Notifications */}
          <Button variant="ghost" size="sm" className="relative w-9 h-9 cursor-pointer" onClick={() => setOpen(true)}>
            <Bell className="w-4 h-4" />
            <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center text-xs bg-destructive">
              3
            </Badge>
          </Button>

          <AnimatePresence>
            {open && (
              <>

                {/* 🔹 Right Panel */}
                <motion.div
                  className="fixed top-0 right-0 h-screen w-80 bg-white dark:bg-neutral-900 shadow-xl z-50 p-4"
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                  {/* Header */}
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-semibold">Notifications</h2>
                    <Button variant="ghost" size="icon" onClick={() => setOpen(false)} className="cursor-pointer">
                      <X className="h-5 w-5" />
                    </Button>
                  </div>

                  {/* Content */}
                  <div className="space-y-3">
                    <div className="p-3 border dark:bg-neutral-800 rounded-md">Train 123 delayed by 10 mins</div>
                    <div className="p-3 border dark:bg-neutral-800 rounded-md">New maintenance alert issued</div>
                    <div className="p-3 border dark:bg-neutral-800 rounded-md">High throughput detected at 12:00</div>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Profile */}
          <DropdownMenu>
            <DropdownMenuTrigger >
              <Button variant="ghost" size="sm" className="gap-2">
                <User className="w-4 h-4" />
                <span className="hidden md:inline cursor-pointer">Section Controller</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem className="cursor-pointer">Profile Settings</DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">Shift Handover</DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">Sign Out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </motion.header>
  )
}
