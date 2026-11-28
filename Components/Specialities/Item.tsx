"use client"

import type { IconType } from "react-icons";
import Button from "../Button/Button";

interface SpecialtyItemProps {
  title: string;
  icon: IconType;
  onClick?: () => void;
}

export default function SpecialtyItem({
  title,
  icon: Icon,
  onClick,
}: SpecialtyItemProps) {
  return (
    <Button theme="glass" className="specialty-item" onClick={onClick}>
      <div className="specialty-icon">
        <Icon size={24} />
      </div>
      <span>{title}</span>
    </Button>
  );
}