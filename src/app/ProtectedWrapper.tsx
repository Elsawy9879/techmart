"use client"

import { ReactNode } from "react"
import { useAuth } from "./context/AuthContext"

interface ProtectedWrapperProps {
  children: ReactNode
}

export default function ProtectedWrapper({ children }: ProtectedWrapperProps) {
  const { loading, isAuthenticated } = useAuth()

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        Loading...
      </div>
    )
  }

  if (!isAuthenticated) {
    if (typeof window !== "undefined") {
      window.location.href = "/login"
    }
    return null
  }

  return <>{children}</>
}
