import React, { useEffect, useRef, useState } from 'react';
import './FakeLead.css';
import offersData from '../../offers_feakLead.json';

const sources = ["DumBucks", "SURVEY", "OFFERWALL", "TASK", "BONUS"];
const getRandomAmount = () => Math.floor(Math.random() * 90 + 5);
const getRandomSource = () => sources[Math.floor(Math.random() * sources.length)];
const getRandomColor = () => {
  const colors = ["#10b981", "#3b82f6", "#f59e42", "#ef4444", "#a855f7"];
  return colors[Math.floor(Math.random() * colors.length)];
};
// استخدم عرض عشوائي من offers_feakLead.json
const getRandomOffer = () => (offersData && offersData.length ? offersData[Math.floor(Math.random() * offersData.length)] : null);

// وقت عشوائي بين 5 و10 ثواني (بالملي ثانية)
const getRandomInterval = () => Math.floor(Math.random() * (10000 - 5000 + 1)) + 5000;

export default function FakeLead() {
  const [leads, setLeads] = useState([]);
  const [animate, setAnimate] = useState(false);
  const [users, setUsers] = useState([]);
  const containerRef = useRef();
  const intervalRef = useRef();
  const LEAD_COUNT = 12; // زيادة عدد العناصر لتناسب الحجم الأصغر

  // جلب بيانات حقيقية من randomuser.me
  useEffect(() => {
    fetch(`https://randomuser.me/api/?results=30&nat=us,gb,ca,au`)
      .then(res => res.json())
      .then(data => setUsers(data.results))
      .catch(() => setUsers([]));
  }, []);

  // تجهيز أول بيانات عند توفر المستخدمين
  useEffect(() => {
    if (users.length) {
      setLeads(
        Array.from({ length: LEAD_COUNT }, (_, i) => {
          const user = users[i % users.length];
          return {
            name: `${user.name.first} ${user.name.last}`,
            img: user.picture.thumbnail,
            amount: getRandomAmount(),
            source: getRandomSource(),
            color: getRandomColor(),
            info: getRandomOffer()
          };
        })
      );
    }
  }, [users]);

  // Slider effect: كل فترة عشوائية يضاف يوزر جديد من الشمال ويتحركوا لليمين مع أنيميشن
  useEffect(() => {
    if (!users.length) return;

    function moveSlider() {
      setAnimate(true);
      setTimeout(() => {
        setLeads(prev => {
          // اختار يوزر جديد غير مستخدم حاليا
          let nextUser;
          let tries = 0;
          do {
            nextUser = users[Math.floor(Math.random() * users.length)];
            tries++;
          } while (
            prev.some(l => l.name === `${nextUser.name.first} ${nextUser.name.last}`) && tries < 10
          );
          const newLead = {
            name: `${nextUser.name.first} ${nextUser.name.last}`,
            img: nextUser.picture.thumbnail,
            amount: getRandomAmount(),
            source: getRandomSource(),
            color: getRandomColor(),
            info: getRandomOffer()
          };
          // أضف الجديد في أول القائمة (شمال) واحذف آخر واحد (يمين)
          return [newLead, ...prev.slice(0, prev.length - 1)];
        });
        setAnimate(false);
        // حدد وقت عشوائي جديد للحركة القادمة
        const nextInterval = getRandomInterval();
        intervalRef.current = setTimeout(moveSlider, nextInterval);
      }, 400);
    }

    // أول حركة بعد وقت عشوائي
    const firstInterval = getRandomInterval();
    intervalRef.current = setTimeout(moveSlider, firstInterval);

    return () => clearTimeout(intervalRef.current);
  }, [users]);

  return (
    <div className="FakeLead" ref={containerRef}>
      <div className={`fakelead-list slider-move-left${animate ? ' animate' : ''}`}>
        {leads.map((lead, idx) => (
          <div className="item_lea" key={idx}>

            <div className="fakelead-item" >
              {/* الصورة على الشمال */}
              <div className="fakelead-img" style={{ background: '#10b981' }}>
                <div className="fakelead-avatar" style={{ color: '#fff' }}>
                  {lead.name && lead.name.length > 0 ? lead.name[0] : "?"}
                </div>
              </div>
              {/* الاسم والمصدر */}
              <div className="fakelead-info">
                <div className="fakelead-name">{lead.name}</div>
                <div className="fakelead-source">{lead.source}</div>
              </div>
              {/* السعر على اليمين */}
              <div className="fakelead-amount">
                ${Math.round(lead.amount / 3)}
              </div>
            </div>
            
            <div className="information">
                <div className="wall item-info"><span>wall : </span> <span>{lead?.info?.wall ?? '-'}</span></div>
                <div className="offer item-info"><span>offer</span> <span>{lead?.info?.offer ?? '-'}</span></div>
                <div className="amount item-info"><span>amount</span> <span>${lead?.info?.amount ?? '-'}</span></div>
            </div>
          </div>

        ))}
      </div>
    </div>
  );
}
