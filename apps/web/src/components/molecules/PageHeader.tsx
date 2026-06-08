import React from "react";
import { Heading, Lead } from "../atoms/Typography";

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export function PageHeader({ title, subtitle, action }: PageHeaderProps) {
  return (
    <div className="flex items-start justify-between mb-10">
      <div>
        <Heading level="h1">{title}</Heading>
        <div className="w-12 h-1.5 bg-orange-500 rounded-full mt-4" />
        {subtitle && <Lead className="mt-3">{subtitle}</Lead>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
