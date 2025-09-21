"use client"

import { ReactNode, useEffect } from "react"
import { useAuth } from "./context/AuthContext"
import { useRouter } from "next/navigation"

interface PublicLayoutProps {
  children: ReactNode
}

export default function PublicLayout({ children }: PublicLayoutProps) {
  const { isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/products")
    }
  }, [isAuthenticated, router])

  return <>{children}</>
}
