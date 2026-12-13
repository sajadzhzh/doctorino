
import { FiArrowUpLeft } from "react-icons/fi";
import type { IconType } from "react-icons";

import "./StatCard.css";

export interface StatCardProps {
  title: string;
  value: string | number;
  description: string;
  icon: IconType;
  color?: "blue" | "green" | "purple" | "orange";
}

export interface AdminStat {
  title: string;
  value: string;
  description: string;
  icon: IconType;
  color: "blue" | "green" | "purple" | "orange";
}

export default function StatCard({
  title,
  value,
  description,
  icon: Icon,
  color = "blue",
}: StatCardProps) {
  return (
    <article className={`stats-card ${color}`}>
      <div className="stats-card-top">
        <span className="stats-card-icon">
          <Icon />
        </span>

        <span className="stats-card-arrow">
          <FiArrowUpLeft />
        </span>
      </div>

      <div className="stats-card-info">
        <h3>{title}</h3>
        <strong>{value}</strong>
        <p>{description}</p>
      </div>
    </article>
  );
}
