"use client"

import Image from "next/image"

export default function RightSidebar() {
  return (
    <div style={{
      width: "320px",
      height: "100vh",
      backgroundColor: "#FFFFFF",
      borderLeft: "1px solid #E2E8F0",
      display: "flex",
      flexDirection: "column",
      gap: "32px",
      padding: "40px 24px",
      boxSizing: "border-box",
      overflowY: "auto"
    }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: "12px"
      }}>
        <div style={{ position: "relative" }}>
          <Image 
            src="/profile.png" 
            alt="profile image" 
            width={190} 
            height={190} 
          />
        </div>
        <div>
          <h2 style={{ fontSize: "18px", fontWeight: "700", color: "#2C234E", margin: 0 }}>
            AR Shakir
          </h2>
          <p style={{ fontSize: "13px", color: "#A0AEC0", margin: "4px 0 0 0" }}>
            Designer
          </p>
        </div>
      </div>

      <div style={{
        display: "flex",
        justifyContent: "space-between",
        textAlign: "center",
        padding: "0 10px"
      }}>
        <div>
          <div style={{ fontSize: "16px", fontWeight: "700", color: "#2C234E" }}>457</div>
          <div style={{ fontSize: "12px", color: "#A0AEC0", marginTop: "4px" }}>Projects</div>
        </div>
        <div>
          <div style={{ fontSize: "16px", fontWeight: "700", color: "#2C234E" }}>450</div>
          <div style={{ fontSize: "12px", color: "#A0AEC0", marginTop: "4px" }}>Completed</div>
        </div>
        <div>
          <div style={{ fontSize: "16px", fontWeight: "700", color: "#2C234E" }}>12</div>
          <div style={{ fontSize: "12px", color: "#A0AEC0", marginTop: "4px" }}>Awards</div>
        </div>
      </div>

      <div style={{
        backgroundColor: "#4C3592",
        borderRadius: "24px",
        padding: "24px",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        color: "#FFFFFF"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "16px", fontWeight: "600" }}>Campaign Earnings</span>
          <span style={{ fontSize: "18px", fontWeight: "700", cursor: "pointer" }}>···</span>
        </div>

        <div style={{ display: "flex", justifyContent: "center", margin: "10px 0" }}>
          <Image 
            src="/calc.png" 
            alt="calc image" 
            width={185} 
            height={140} 
          />
        </div>

        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: "12px", color: "#B7A8E6" }}>Earnings</div>
            <div style={{ fontSize: "18px", fontWeight: "700", marginTop: "4px" }}>$15.5k</div>
          </div>
          <div>
            <div style={{ fontSize: "12px", color: "#B7A8E6" }}>Expenses</div>
            <div style={{ fontSize: "18px", fontWeight: "700", marginTop: "4px" }}>$11.4k</div>
          </div>
        </div>

        <div>
          <Image 
            src="/sound.png" 
            alt="sound image" 
            width={230} 
            height={40} 
          />
        </div>

        <div style={{
          backgroundColor: "#FF8E6E",
          borderRadius: "16px",
          padding: "16px",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          marginTop: "10px"
        }}>
          <div style={{ fontSize: "15px", fontWeight: "700" }}>Need More Ideas?</div>
          <div style={{ fontSize: "12px", color: "#FFF0EB", lineHeight: "1.4" }}>
            Upgrade to pro max for added benefits.
          </div>
          <div style={{ 
            fontSize: "12px", 
            fontWeight: "700", 
            textAlign: "right", 
            cursor: "pointer",
            marginTop: "4px"
          }}>
            Upgrade Now!
          </div>
        </div>
      </div>
    </div>
  )
}