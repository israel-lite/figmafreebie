"use client"

import LeftSidebar from "@/components/LeftSidebar"
import Navbar from "@/components/Navbar"
import RightSidebar from "@/components/RightSidebar"

export default function Home() {
  return (
    <div style={{
      display: "flex",
      width: "100vw",
      height: "100vh",
      backgroundColor: "#F8FAFC",
      overflow: "hidden"
    }}>
      <LeftSidebar />

      <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        overflow: "hidden"
      }}>
        <Navbar />
        
        <div style={{
          flex: 1,
          padding: "0 40px 40px 40px",
          overflowY: "auto",
          boxSizing: "border-box"
        }}>
          <div style={{
            width: "100%",
            height: "100%",
            border: "2px dashed #CBD5E1",
            borderRadius: "16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#94A3B8",
            fontSize: "14px"
          }}>
            Workspace Content Area
          </div>
        </div>
      </div>

      <RightSidebar />
    </div>
  )
}