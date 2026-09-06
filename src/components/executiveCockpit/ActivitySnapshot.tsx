import React from 'react';
import { getRecentActivities } from '@/domain/executiveCockpitData';
import { Calendar, CheckCircle2, Clock } from 'lucide-react';

export const ActivitySnapshot: React.FC = () => {
  const activities = getRecentActivities();

  return (
    <div
      data-testid="activity-snapshot"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        width: '100%',
      }}
    >
      {activities.map((act) => {
        const isCompleted = act.status === 'COMPLETED';

        return (
          <div
            key={act.id}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '12px',
              padding: '8px 10px',
              borderRadius: '6px',
              background: 'rgba(5, 18, 17, 0.45)',
              border: '1px solid rgba(0, 217, 198, 0.08)',
            }}
          >
            {/* Status Icon */}
            <div
              style={{
                marginTop: '2px',
                color: isCompleted ? '#00D9C6' : '#8FA3A1',
                flexShrink: 0,
              }}
            >
              {isCompleted ? <CheckCircle2 size={14} /> : <Clock size={14} />}
            </div>

            {/* Content */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span
                    style={{
                      fontSize: '10px',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      padding: '1px 5px',
                      borderRadius: '3px',
                      background: 'rgba(0, 217, 198, 0.1)',
                      color: '#00D9C6',
                      border: '1px solid rgba(0, 217, 198, 0.2)',
                    }}
                  >
                    {act.type}
                  </span>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: '#FFFFFF' }}>
                    {act.entityName}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: '10.5px',
                    color: 'var(--color-text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <Calendar size={11} />
                  {act.date}
                </span>
              </div>

              <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', lineHeight: 1.35 }}>
                {act.details}
              </div>

              <div style={{ fontSize: '10px', color: 'rgba(143, 163, 161, 0.8)', marginTop: '2px' }}>
                Akteur: <span style={{ color: '#E2E8F0' }}>{act.actor}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
