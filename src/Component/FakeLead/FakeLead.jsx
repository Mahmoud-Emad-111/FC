import React, { useEffect, useRef, useState } from 'react';
import './FakeLead.css';
import offersData from '../../offers_feakLead.json';
import Pusher from 'pusher-js';

const sources = ["DumBucks", "SURVEY", "OFFERWALL", "TASK", "BONUS"];
const colors = ["#10b981", "#3b82f6", "#f59e42", "#ef4444", "#a855f7"];
const TICK_MS = 7000; // حركة كل 7 ثواني بشكل متزامن بين كل الأجهزة/التابات
const getColorByIndex = (i) => colors[Math.abs(i) % colors.length];
const getSourceByIndex = (i) => sources[Math.abs(i) % sources.length];
const getAvatarGradient = (i) => {
  const c1 = colors[Math.abs(i) % colors.length];
  const c2 = colors[(Math.abs(i) + 2) % colors.length];
  return `linear-gradient(135deg, ${c1} 0%, ${c2} 100%)`;
};

export default function FakeLead() {
  const [leads, setLeads] = useState([]);
  const [animate, setAnimate] = useState(false);
  const [isOnline, setIsOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true);
  const containerRef = useRef();
  const intervalRef = useRef();
  const timeoutRef = useRef();
  const LEAD_COUNT = 12; // عدد العناصر المعروضة

  // راقب حالة الإنترنت لإيقاف/استئناف السلايدر
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // تحديث الحالة مبدئيًا
    setIsOnline(typeof navigator !== 'undefined' ? navigator.onLine : true);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // توليد متزامن معتمد على الوقت بحيث كل الأجهزة/التابات تشوف نفس القايمة
  useEffect(() => {
    if (!offersData || !offersData.length) return;

    const clearTimers = () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (intervalRef.current) clearInterval(intervalRef.current);
      timeoutRef.current = null;
      intervalRef.current = null;
    };

    // نظف المؤقتات القديمة في كل مرة تتغير حالة الاتصال
    clearTimers();

    if (!isOnline) {
      // لما يبقى الجهاز أوفلاين، قف الحركة
      setAnimate(false);
      return () => {
        clearTimers();
      };
    }

    const buildLead = (index) => {
      const offer = offersData[Math.abs(index) % offersData.length];
      return {
        name: offer.name,
        img: null,
        amount: offer.amount,
        source: getSourceByIndex(index),
        color: getColorByIndex(index),
        avatarBg: getAvatarGradient(index),
        info: offer
      };
    };

    const computeLeads = (tick) => {
      return Array.from({ length: LEAD_COUNT }, (_, i) => buildLead(tick - i));
    };

    const now = Date.now();
    const currentTick = Math.floor(now / TICK_MS);
    setLeads(computeLeads(currentTick));

    const msToNext = TICK_MS - (now % TICK_MS);
    timeoutRef.current = setTimeout(() => {
      setAnimate(true);
      setLeads((prev) => {
        const tick = Math.floor(Date.now() / TICK_MS);
        const nextItem = buildLead(tick);
        return [nextItem, ...prev].slice(0, LEAD_COUNT);
      });
      setTimeout(() => setAnimate(false), 400);

      intervalRef.current = setInterval(() => {
        setAnimate(true);
        setLeads((prev) => {
          const tick = Math.floor(Date.now() / TICK_MS);
          const nextItem = buildLead(tick);
          return [nextItem, ...prev].slice(0, LEAD_COUNT);
        });
        setTimeout(() => setAnimate(false), 400);
      }, TICK_MS);
    }, msToNext);

    return () => {
      clearTimers();
    };
  }, [isOnline]);

  // Subscribe to Pusher for real-time fake leads pushed from backend
  useEffect(() => {
    const key = process.env.REACT_APP_PUSHER_KEY;
    const cluster = process.env.REACT_APP_PUSHER_CLUSTER;

    if (!key || !cluster) {
      console.warn('Missing Pusher config: REACT_APP_PUSHER_KEY / REACT_APP_PUSHER_CLUSTER');
      return;
    }

    const pusher = new Pusher(key, {
      cluster,
      forceTLS: true,
    });

    const channel = pusher.subscribe('fake-leads');

    const onLead = (data) => {
      try {
        const idx = Date.now();
        const next = {
          name: data?.name ?? 'Anonymous',
          img: null,
          amount: data?.amount ?? 0,
          source: 'OFFERWALL',
          color: getColorByIndex(idx),
          avatarBg: getAvatarGradient(idx),
          info: {
            wall: data?.wall ?? 'Unknown',
            offer: data?.offer ?? 'Offer',
            amount: data?.amount ?? 0,
          },
        };

        setAnimate(true);
        setLeads((prev) => [next, ...prev].slice(0, LEAD_COUNT));
        setTimeout(() => setAnimate(false), 400);
      } catch (e) {
        console.error('Failed to handle lead.created event', e);
      }
    };

    channel.bind('lead.created', onLead);

    return () => {
      try { channel.unbind('lead.created', onLead); } catch (_) {}
      try { pusher.unsubscribe('fake-leads'); } catch (_) {}
      try { pusher.disconnect(); } catch (_) {}
    };
  }, [LEAD_COUNT]);

  return (
    <div className="LiveLead" ref={containerRef}>
      <div className={`livelead-list slider-move-left${animate ? ' animate' : ''}`}>
        {leads.map((lead, idx) => (
          <div className="item_lea" key={idx}>

            <div className="livelead-item" >
              {/* الصورة على الشمال */}
              <div className="livelead-img" style={{ background: lead.color }}>
                <div className="livelead-avatar" style={{ color: '#fff', background: lead.avatarBg }}>
                  {lead.name && lead.name.length > 0 ? lead.name[0] : "?"}
                </div>
                
              </div>
              {/* الاسم والمصدر */}
              <div className="livelead-info">
                <div className="livelead-name">{lead.name}</div>
                <div className="livelead-source">{lead?.info?.wall}</div>
              </div>
              {/* السعر على اليمين */}
              <div className="livelead-amount">
                ${lead?.info?.amount ?? '-'}
              </div>
            </div>
            
            <div className="information">
                <div className="wall item-info"><span>wall : </span> <span>{lead?.info?.wall ?? '-'}</span></div>
                <div className="offer item-info"><span>offer : </span> <span>{lead?.info?.offer ?? '-'}</span></div>
                <div className="amount item-info"><span>amount : </span> <span>${lead?.info?.amount ?? '-'}</span></div>
            </div>
          </div>

        ))}
      </div>
    </div>
  );
}
