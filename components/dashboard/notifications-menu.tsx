"use client"

import { useState } from "react"
import {
  Bell,
  CircleCheck,
  Info,
  type LucideIcon,
  OctagonX,
  TriangleAlert,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import type { NotificationItem, NotificationType } from "@/types/portfolio"

const TYPE_ICONS: Record<NotificationType, LucideIcon> = {
  success: CircleCheck,
  info: Info,
  warning: TriangleAlert,
  error: OctagonX,
}

const TYPE_STYLES: Record<NotificationType, string> = {
  success: "text-brand-emerald",
  info: "text-brand-blue",
  warning: "text-amber-500",
  error: "text-destructive",
}

interface NotificationsMenuProps {
  notifications: NotificationItem[]
}

export function NotificationsMenu({ notifications: initial }: NotificationsMenuProps) {
  const [notifications, setNotifications] = useState(initial)
  const unreadCount = notifications.filter((notification) => !notification.read).length

  function markAllRead() {
    setNotifications((prev) => prev.map((notification) => ({ ...notification, read: true })))
  }

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ""}`}
            className="relative"
          >
            <Bell className="size-4" />
            {unreadCount > 0 ? (
              <span className="absolute top-1 right-1 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                {unreadCount}
              </span>
            ) : null}
          </Button>
        }
      />
      <PopoverContent align="end" className="w-80 gap-0 p-0">
        <PopoverHeader className="flex-row items-center justify-between gap-2 px-3 pt-3 pb-2">
          <PopoverTitle>Notifications</PopoverTitle>
          {unreadCount > 0 ? (
            <button
              type="button"
              onClick={markAllRead}
              className="text-xs font-medium text-primary hover:underline"
            >
              Mark all read
            </button>
          ) : null}
        </PopoverHeader>
        <div className="flex max-h-80 flex-col gap-0.5 overflow-y-auto p-1.5">
          {notifications.map((notification) => {
            const Icon = TYPE_ICONS[notification.type]
            return (
              <div
                key={notification.id}
                className={cn(
                  "flex items-start gap-2.5 rounded-lg px-2 py-2 text-left",
                  !notification.read && "bg-muted/60"
                )}
              >
                <Icon className={cn("mt-0.5 size-4 shrink-0", TYPE_STYLES[notification.type])} />
                <div className="min-w-0 flex-1 space-y-0.5">
                  <p className="text-sm font-medium text-foreground">{notification.title}</p>
                  <p className="text-xs text-muted-foreground">{notification.description}</p>
                  <p className="text-[11px] text-muted-foreground/70">{notification.timestamp}</p>
                </div>
                {!notification.read ? (
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                ) : null}
              </div>
            )
          })}
        </div>
      </PopoverContent>
    </Popover>
  )
}
