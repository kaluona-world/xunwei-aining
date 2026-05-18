// pages/adress/mymap.js
Page({
  /**
   * 页面的初始数据
   */
  data: {
    markers:[
      {id:401,
        longitude:102.823034,
        latitude:23.618787,
        title:"建水临安酒店",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzjibaQJic3X132YxZmCpRRSrOBjw8Vcl5zUEIQCusicxCwIF8MycfibXR1ianicsONEAZ1McfNicdmcoeW9sQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35},
      {id:402,
        longitude:113.261334,
        latitude:23.12849,
        title:"广东迎宾馆",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzjibaQJic3X132YxZmCpRRSrOBjw8Vcl5zUEIQCusicxCwIF8MycfibXR1ianicsONEAZ1McfNicdmcoeW9sQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35},
  
      {id:403,
        longitude:99.198901,
        latitude:25.115982,
        title:"保山青华海官房花园酒店",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzjibaQJic3X132YxZmCpRRSrOBjw8Vcl5zUEIQCusicxCwIF8MycfibXR1ianicsONEAZ1McfNicdmcoeW9sQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35},
  
      {id:404,
        longitude:100.224023,
        latitude:25.592056,
        title:"大理苍山饭店",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzjibaQJic3X132YxZmCpRRSrOBjw8Vcl5zUEIQCusicxCwIF8MycfibXR1ianicsONEAZ1McfNicdmcoeW9sQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35},
  
      {id:405,
        longitude:102.537548,
        latitude:24.300868,
        title:"半山常乐温泉酒店",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzjibaQJic3X132YxZmCpRRSrOBjw8Vcl5zUEIQCusicxCwIF8MycfibXR1ianicsONEAZ1McfNicdmcoeW9sQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35},
  
      {id:406,
        longitude:98.588976,
        latitude:24.435194,
        title:"芒市宾馆",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzjibaQJic3X132YxZmCpRRSrOBjw8Vcl5zUEIQCusicxCwIF8MycfibXR1ianicsONEAZ1McfNicdmcoeW9sQ/640?wx_fmt=png&amp;from=appmsg.png",
        width:35,
        height:35},
    ],
    //自定义标记点数组
  //纬度（默认安宁市大屯片区）
  latitude: 24.91647,
  //经度
  longitude: 102.46961,
},
onLoad: function() { 
  var that = this; 
  wx.getLocation({
    type: 'gcj02',
    success: function (res) {
      that.setData({
        longitude: res.longitude,
        latitude: res.latitude,
      })
    },
    fail: function () {
      console.log('定位失败，保持默认坐标');
    }
  })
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