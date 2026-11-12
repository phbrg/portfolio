import s from './Career.module.css'

import type { ReactNode } from 'react';

import { FiBriefcase, FiArrowUpRight } from "react-icons/fi";

type role = {
  id: number;
  title: string;
  company: string;
  date?: string;
  // texto curto opcional, antes dos bullets
  description?: string;
  bulletPoints?: Array<ReactNode>;
  // link opcional (ex.: certificado de uma conquista)
  link?: {
    href: string;
    label: string;
  };
}

type CareerType = {
  roles: Array<role>;
  language: any;
  // por padrão o card é o de Carreira; a página de Conquistas reaproveita com outro título e ícone
  heading?: string;
  icon?: ReactNode;
}

export const Career = ({roles, language, heading, icon}: CareerType) => {
  return (
    <div className={`${s.Career} df-card-style`}>
      <div className={s.header}>
        <span className={s.headerIcon}>{icon ?? <FiBriefcase />}</span>
        <h3>{heading ?? (language == 'pt' ? 'Carreira' : 'Career')}</h3>
      </div>
      {
        roles.map((role) => (
          <div
            className={`${s.role} ${role.id > 1 ? s.borderTop : ''}`}
            key={role.id}
          >
            <div className={s.roleHeader}>
              <div>
                <h4>{role.title}</h4>
                {role.date && <p>{role.date}</p>}
              </div>
              <p>{role.company}</p>
            </div>
              {
                role.description &&
                <p className={s.description}>{role.description}</p>
              }
              {
                role.bulletPoints &&
                <ul>{
                  role.bulletPoints.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))
                }</ul>
              }
              {
                role.link &&
                <a className={s.link} href={role.link.href} target="_blank" rel="noopener noreferrer">
                  {role.link.label}
                  <FiArrowUpRight aria-hidden />
                </a>
              }
          </div>
        ))
      }
    </div>
  )
}
