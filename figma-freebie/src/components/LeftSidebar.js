"use client"

import Image from "next/image"

export default function LeftSidebar() {
  return (
    <div style={{
      width: "260px",
      height: "100vh",
      backgroundColor: "#FFFFFF",
      borderRight: "1px solid #E2E8F0",
      display: "flex",
      flexDirection: "column",
      padding: "32px 24px",
      boxSizing: "border-box",
      overflowY: "auto"
    }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "40px", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <Image 
            src="/search.jpeg" 
            alt="search icon" 
            width={32} 
            height={32} 
          />
          <span style={{ 
            fontSize: "22px", 
            fontWeight: "700", 
            color: "#2D3748" 
          }}>
            Jaida
          </span>
        </div>

        <nav style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: "16px", 
            color: "#6B46C1", 
            fontWeight: "600",
            cursor: "pointer"
          }}>
            <Image 
              src="/home.png" 
              alt="home icon" 
              width={40} 
              height={40} 
            />
            <span>Home</span>
          </div>

          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: "16px", 
            color: "#A0AEC0", 
            cursor: "pointer" 
          }}>
            <Image 
              src="/location.png" 
              alt="locations icon" 
              width={40} 
              height={40} 
            />
            <span>Locations</span>
          </div>

          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: "16px", 
            color: "#A0AEC0", 
            cursor: "pointer" 
          }}>
            <Image 
              src="/cloud.png" 
              alt="cloud storage icon" 
              width={40} 
              height={40} 
            />
            <span>Cloud Storage</span>
          </div>

          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "space-between",
            color: "#A0AEC0", 
            cursor: "pointer" 
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <Image 
                src="/message.png" 
                alt="messages icon" 
                width={40} 
                height={40} 
              />
              <span>Messages</span>
            </div>
            <span style={{
              backgroundColor: "#553C9A",
              color: "#FFFFFF",
              fontSize: "12px",
              fontWeight: "600",
              padding: "2px 8px",
              borderRadius: "6px"
            }}>
              10
            </span>
          </div>

          <hr style={{ border: "none", borderTop: "1px solid #EDF2F7", margin: "8px 0" }} />

          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: "16px", 
            color: "#A0AEC0", 
            cursor: "pointer" 
          }}>
            <Image 
              src="/calender.png" 
              alt="calendar icon" 
              width={40} 
              height={40} 
            />
            <span>Calendar</span>
          </div>

          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: "16px", 
            color: "#A0AEC0", 
            cursor: "pointer" 
          }}>
            <Image 
              src="/saved.jpeg" 
              alt="saved icon" 
              width={40} 
              height={40} 
            />
            <span>Saved</span>
          </div>

          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: "16px", 
            color: "#A0AEC0", 
            cursor: "pointer" 
          }}>
            <Image 
              src="/share.png" 
              alt="shared files" 
              width={30} 
              height={30} 
            />
            <span>Shared Files</span>
          </div>
        </nav>
      </div>

      <div style={{
        backgroundColor: "#EDF2F7",
        borderRadius: "16px",
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "12px",
        marginTop: "40px",
        flexShrink: 0
      }}>
        <Image 
          src="/cart-replace.png" 
          alt="---" 
          width={100} 
          height={120} 
        />
        <button style={{
          backgroundColor: "#FFFFFF",
          border: "none",
          borderRadius: "20px",
          padding: "8px 16px",
          fontWeight: "600",
          color: "#2D3748",
          boxShadow: "0px 4px 6px rgba(0,0,0,0.05)",
          cursor: "pointer",
          whiteSpace: "nowrap"
        }}>
          Let's Talk 😂
        </button>
      </div>
    </div>
  )
}