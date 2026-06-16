"use client"

import Image from "next/image"

export default function Navbar() {
  return (
    <div style={{
      height: "80px",
      width: "100%",
      backgroundColor: "transparent",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 40px",
      boxSizing: "border-box"
    }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
        <h1 style={{
          fontSize: "24px",
          fontWeight: "700",
          color: "#2C234E",
          margin: 0
        }}>
          Analytics
        </h1>
        <p style={{
          fontSize: "13px",
          color: "#A0AEC0",
          margin: 0
        }}>
          Welcome back, Let's get back to work.
        </p>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          backgroundColor: "#F7FAFC",
          borderRadius: "12px",
          padding: "10px 16px",
          width: "280px",
          justifyContent: "space-between",
          boxSizing: "border-box"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <Image 
              src="/search.jpeg" 
              alt="search icon" 
              width={16} 
              height={16} 
            />
            <span style={{ color: "#A0AEC0", fontSize: "14px" }}>
              Search Dashboard
            </span>
          </div>
          <Image 
            src="/searchcomp.png" 
            alt="---" 
            width={16} 
            height={16} 
          />
        </div>

        <div style={{ cursor: "pointer" }}>
          <Image 
            src="/messages.png" 
            alt="messages icon" 
            width={20} 
            height={20} 
          />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            backgroundColor: "#FFFFFF",
            padding: "10px",
            borderRadius: "12px",
            boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.03)",
            cursor: "pointer"
          }}>
            <Image 
              src="/note.jpeg" 
              alt="notification icon" 
              width={30} 
              height={30} 
            />
          </div>
          
          <div style={{
            backgroundColor: "#FFFFFF",
            padding: "10px",
            borderRadius: "12px",
            boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.03)",
            cursor: "pointer"
          }}>
            <Image 
              src="/user.jpeg" 
              alt="user icon" 
              width={30} 
              height={30} 
            />
          </div>
        </div>
      </div>
    </div>
  )
}