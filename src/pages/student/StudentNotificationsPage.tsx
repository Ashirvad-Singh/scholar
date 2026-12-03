import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/ui/Button';
import { cn } from '../../lib/utils';

export function StudentNotificationsPage() {
  const {
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    unreadNotificationsCount,
  } = useApp();

  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const visible =
    filter === 'unread' ? notifications.filter((n) => !n.read) : notifications;

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Notifications</h1>
          <p className="mt-1 text-sm text-slate-600 tabular-nums">
            {unreadNotificationsCount} unread update{unreadNotificationsCount === 1 ? '' : 's'}.
          </p>
        </div>

        {unreadNotificationsCount > 0 && (
          <Button variant="outline" size="sm" onClick={markAllNotificationsRead}>
            <CheckCheck className="h-4 w-4" />
            Mark All as Read
          </Button>
        )}
      </div>

      <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={cn(
            'px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer',
            filter === 'all'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          )}
        >
          All ({notifications.length})
        </button>
        <button
          type="button"
          onClick={() => setFilter('unread')}
          className={cn(
            'px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer',
            filter === 'unread'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          )}
        >
          Unread ({unreadNotificationsCount})
        </button>
      </div>

      {visible.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
          <h2 className="text-base font-semibold text-slate-900">All caught up</h2>
          <p className="mt-1.5 text-sm text-slate-500">
            You have no unread scholarship notifications right now.
          </p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          {visible.map((item) => (
            <div
              key={item.id}
              className={cn(
                'p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 transition-colors',
                !item.read && 'bg-blue-50/35'
              )}
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-blue-700">{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.timestamp}</span>
                  {!item.read && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-slate-900">Unread</span>
                    </>
                  )}
                </div>
                <h2 className="text-sm sm:text-base font-semibold text-slate-900">
                  {item.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">{item.message}</p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {item.actionUrl && (
                  <Link
                    to={item.actionUrl}
                    onClick={() => markNotificationRead(item.id)}
                    className="text-xs font-medium text-blue-600 hover:text-blue-800 whitespace-nowrap"
                  >
                    Open details
                  </Link>
                )}
                {!item.read && (
                  <button
                    type="button"
                    onClick={() => markNotificationRead(item.id)}
                    className="text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer whitespace-nowrap"
                  >
                    Mark read
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
