// pages/adress/mymap.js
Page({
  /**
   * 页面的初始数据
   */
  data: {
    markers:[
      {
        id:101,
        longitude:100.21953,
        latitude:25.581766,
        title:"野火咖啡馆(下关人民南路店)",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2WkZRrXTk1Smg9iczDBpHZM20yIABbv1PaVCI0q0C0FwJge5VbtTic1FQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:102,
        longitude:98.593966,
        latitude:24.440647,
        title:"树下咖啡(河东路店)",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2WkZRrXTk1Smg9iczDBpHZM20yIABbv1PaVCI0q0C0FwJge5VbtTic1FQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:103,
        longitude:98.583892,
        latitude:24.437004,
        title:"梅子咖啡",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2WkZRrXTk1Smg9iczDBpHZM20yIABbv1PaVCI0q0C0FwJge5VbtTic1FQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:104,
        longitude:98.583892,
        latitude:24.437004,
        title:"梅子咖啡",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2WkZRrXTk1Smg9iczDBpHZM20yIABbv1PaVCI0q0C0FwJge5VbtTic1FQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:105,
        longitude:102.708793,
        latitude:25.037954,
        title:"Rebon V 好再小院",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2WkZRrXTk1Smg9iczDBpHZM20yIABbv1PaVCI0q0C0FwJge5VbtTic1FQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:106,
        longitude:102.708793,
        latitude:25.037954,
        title:"Rebon V 好再小院",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2WkZRrXTk1Smg9iczDBpHZM20yIABbv1PaVCI0q0C0FwJge5VbtTic1FQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:107,
        longitude:102.711329,
        latitude:25.034187,
        title:"豆酌Douzo咖啡(同仁街店)：菠萝美式",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2WkZRrXTk1Smg9iczDBpHZM20yIABbv1PaVCI0q0C0FwJge5VbtTic1FQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35 
      },
      {
        id:108,
        longitude:102.711351,
        latitude:25.033853,
        title:"WARM暖和(同仁街步行街店)",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2WkZRrXTk1Smg9iczDBpHZM20yIABbv1PaVCI0q0C0FwJge5VbtTic1FQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:109,
        longitude:102.675736,
        latitude:25.065834,
        title:"上升五米Five Meters Up",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2WkZRrXTk1Smg9iczDBpHZM20yIABbv1PaVCI0q0C0FwJge5VbtTic1FQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:110,
        longitude:102.728247,
        latitude:25.036813,
        title:"五里咖啡(汇都国际中心店):手冲好喝",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2WkZRrXTk1Smg9iczDBpHZM20yIABbv1PaVCI0q0C0FwJge5VbtTic1FQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:111,
        longitude:102.688754,
        latitude:25.051192,
        title:"好事咖啡 House coffee",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2WkZRrXTk1Smg9iczDBpHZM20yIABbv1PaVCI0q0C0FwJge5VbtTic1FQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35 
      },
      {
        id:112,
        longitude:102.683161,
        latitude:25.0409,
        title:"三千冲咖啡(棕树营店)：梅子美式+九犀面包",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2WkZRrXTk1Smg9iczDBpHZM20yIABbv1PaVCI0q0C0FwJge5VbtTic1FQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:113,
        longitude:102.712358,
        latitude:25.043701,
        title:"放轻松咖啡馆",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2WkZRrXTk1Smg9iczDBpHZM20yIABbv1PaVCI0q0C0FwJge5VbtTic1FQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:114,
        longitude:102.698876,
        latitude:25.046519,
        title:"山河咖啡 the land coffee",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2WkZRrXTk1Smg9iczDBpHZM20yIABbv1PaVCI0q0C0FwJge5VbtTic1FQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:115,
        longitude:102.697876,
        latitude:25.050883,
        title:"光宗三号咖啡馆：炸洋芋、炸豌豆粉、碧夏",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2WkZRrXTk1Smg9iczDBpHZM20yIABbv1PaVCI0q0C0FwJge5VbtTic1FQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:116,
        longitude:100.218687,
        latitude:25.589825,
        title:"时光咖啡",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2WkZRrXTk1Smg9iczDBpHZM20yIABbv1PaVCI0q0C0FwJge5VbtTic1FQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:117,
        longitude:100.218687,
        latitude:25.589825,
        title:"时光咖啡",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2WkZRrXTk1Smg9iczDBpHZM20yIABbv1PaVCI0q0C0FwJge5VbtTic1FQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:118,
        longitude:100.188328,
        latitude:25.726197,
        title:"时光咖啡in timeCoffee",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2WkZRrXTk1Smg9iczDBpHZM20yIABbv1PaVCI0q0C0FwJge5VbtTic1FQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:119,
        longitude:102.70104,
        latitude:25.044501,
        title:"闲来咖啡馆(翠丽苑店)",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2WkZRrXTk1Smg9iczDBpHZM20yIABbv1PaVCI0q0C0FwJge5VbtTic1FQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:120,
        longitude:102.708038,
        latitude:25.051077,
        title:"树里喵咖啡",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2WkZRrXTk1Smg9iczDBpHZM20yIABbv1PaVCI0q0C0FwJge5VbtTic1FQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:121,
        longitude:102.70104,
        latitude:25.044501,
        title:"闲来咖啡馆(翠丽苑店)",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2WkZRrXTk1Smg9iczDBpHZM20yIABbv1PaVCI0q0C0FwJge5VbtTic1FQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:122,
        longitude:102.693311,
        latitude:25.054789,
        title:"她家TA CAFE(版筑翠园店)",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2WkZRrXTk1Smg9iczDBpHZM20yIABbv1PaVCI0q0C0FwJge5VbtTic1FQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:123,
        longitude:102.699018,
        latitude:25.049547,
        title:"THEEDGE边界之间",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2WkZRrXTk1Smg9iczDBpHZM20yIABbv1PaVCI0q0C0FwJge5VbtTic1FQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:124,
        longitude:102.683227,
        latitude:25.045791,
        title:"早村20号咖啡",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2WkZRrXTk1Smg9iczDBpHZM20yIABbv1PaVCI0q0C0FwJge5VbtTic1FQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:125,
        longitude:106.435003,
        latitude:29.828783,
        title:"木里咖啡MEMORY COFFEE(龙江花园一期店)",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2WkZRrXTk1Smg9iczDBpHZM20yIABbv1PaVCI0q0C0FwJge5VbtTic1FQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35
      }
    ],
    //自定义标记点数组
//纬度（默认安宁市大屯片区）
  latitude: 24.91647,
  //经度
  longitude: 102.46961,
  scale: 18,
},
  onLoad: function() { 
    var that = this;
    // 给所有标记添加常显文字标签
    var markers = this.data.markers.map(function(m) {
      return Object.assign({}, m, {
        label: {
          content: m.title.substring(0, 12),
          color: '#333333',
          fontSize: 11,
          bgColor: '#ffffffcc',
          padding: 3,
          borderRadius: 3,
          anchorY: -18
        }
      });
    });
    that.setData({ markers: markers });
    var mapCtx = wx.createMapContext('map');
    wx.getLocation({
      type: 'gcj02',
      success: function (res) {
        that.setData({
          longitude: res.longitude,
          latitude: res.latitude
        });
        mapCtx.includePoints({
          points: [{latitude: res.latitude, longitude: res.longitude}],
          padding: [80, 80, 80, 80]
        });
      },
      fail: function () {
        console.log('定位失败，保持默认坐标');
      }
    });
  },
  // 点击标记 → 打开导航
  markertap(e) {
    const marker = this.data.markers.find(m => m.id === e.markerId)
    if (!marker) return
    wx.openLocation({
      latitude: marker.latitude,
      longitude: marker.longitude,
      name: marker.title,
      scale: 18
    })
  },
  // 返回首页
  goHome() {
    wx.reLaunch({ url: '/pages/index/index' })
  }
})