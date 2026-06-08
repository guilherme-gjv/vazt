"use client";

import React from "react";
import { Puck } from "@puckeditor/core";
import { puckConfig } from "@/puck/config";
import "@puckeditor/core/dist/index.css";

export interface PuckEditorWrapperProps {
  value: string;
  onChange: (value: string) => void;
}

export default function PuckEditorWrapper({ value, onChange }: PuckEditorWrapperProps) {
  let parsedData;
  const defaultData = { content: [], root: { props: {} }, zones: {} };
  
  try {
    parsedData = JSON.parse(value);
  } catch (e) {
    parsedData = defaultData;
  }

  // Puck renders its own toolbar and drag-and-drop canvas. No extra wrapper UI is needed.
  return (
    <div className="min-h-[600px] w-full border border-border rounded-md">
      <Puck
        config={puckConfig}
        data={parsedData}
        onPublish={(data) => onChange(JSON.stringify(data))}
      />
    </div>
  );
}
