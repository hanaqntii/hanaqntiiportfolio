"use client";
import { useState } from "react";

const tabs = [
  { key: "about", label: "About", },
  { key: "portfolio", label: "Portfolio", content: <p>Portfolio content...</p> },
  { key: "contact", label: "Contact", content: <p>Contact Hana content...</p> },
];

export default function AboutNav() {
  const [activeTab, setActiveTab] = useState("about");

  return (
    <div className="mt-3 ml-6">
      {/* نوار تب‌ها */}
      <nav className="flex gap-6 border-b border-neutral-200 text-sm">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`py-2 ${
              activeTab === tab.key
                ? "border-b-2 border-blue-600 text-blue-600 font-medium"
                : "text-neutral-600 hover:text-neutral-800"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* محتوای تب فعال */}
      <div className="mt-4">
        {tabs.find((t) => t.key === activeTab)?.content}
      </div>
    </div>
  );
}