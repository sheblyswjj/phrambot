// pages/programme/programme.js
Page({
  data: {
    tabs: ['本月', '上月', '预约'],
    activeIndex: 0,
    calendarMonths: [],
    calendarActiveIndex: 2
  },

  onLoad() {
    this.generateCalendarMonths();
  },

  switchTab(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({ activeIndex: index });
  },

  swiperChange(e) {
    const index = e.detail.current;
    if (this.data.calendarMonths.length > 0) {
      this.setData({ calendarActiveIndex: index });
    } else {
      this.setData({ activeIndex: index });
    }
  },

  generateCalendarMonths() {
    const months = [];
    const today = new Date();
    for (let i = -5; i <= 5; i++) {
      const date = new Date(today);
      date.setMonth(today.getMonth() + i);
      months.push(this.generateMonthData(date));
    }
    this.setData({ calendarMonths: months });
  },

  generateMonthData(date) {
    const year = date.getFullYear();
    const month = date.getMonth();
    const weeks = [];
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    let day = new Date(firstDay);
    day.setDate(day.getDate() - day.getDay());

    while (day <= lastDay || weeks.length < 6) {
      const week = { days: [] };
      for (let i = 0; i < 7; i++) {
        const currentDate = new Date(day);
        const isCurrentMonth = currentDate.getMonth() === month;
        const isToday = this.isSameDay(currentDate, new Date());
        const dayOfWeek = currentDate.getDay();
        week.days.push({
          day: currentDate.getDate(),
          date: currentDate.toISOString().split('T')[0],
          isCurrentMonth,
          isToday,
          dayOfWeek
        });
        day.setDate(day.getDate() + 1);
      }
      weeks.push(week);
    }
    return { year, month, weeks };
  },

  isSameDay(d1, d2) {
    return d1.getFullYear() === d2.getFullYear() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getDate() === d2.getDate();
  },

  selectDate(e) {
    const date = e.currentTarget.dataset.date;
    console.log('Selected date:', date);
  },
  onShow() {
    // 双重安全校验
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({
        selected: 1 // 与组件data中的list索引对应
      });
    }
  }

  // onShow() {
  //   const tabBar = this.getTabBar();
  //   if (tabBar) {
  //     tabBar.setData({ selected: 1 }); // 0对应首页索引
      
  //   }
  // }
})