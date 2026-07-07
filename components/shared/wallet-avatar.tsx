import { Wallet } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { generateAvatarDataUri } from "@/utils/avatar"

interface WalletAvatarProps {
  address: string | null
  size?: "sm" | "default" | "lg"
}

/** Deterministic per-address identicon, falling back to a generic wallet icon when disconnected. */
export function WalletAvatar({ address, size = "sm" }: WalletAvatarProps) {
  return (
    <Avatar size={size}>
      {address ? <AvatarImage src={generateAvatarDataUri(address)} alt="" /> : null}
      <AvatarFallback>
        <Wallet className="size-3.5" />
      </AvatarFallback>
    </Avatar>
  )
}
