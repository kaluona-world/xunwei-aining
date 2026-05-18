// pages/adress/mymap.js
Page({
  /**
   * 页面的初始数据
   */
  data: {
    markers:[
      {id:301,
        longitude:99.864935,
        latitude:26.322395,
        title:"先锋书店(沙溪白族书局)",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzjibaQJic3X132YxZmCpRRSrOB6MAtTcxviaa8QAfCQc3zJia7bJKjKjapNg2IdHQ9QeRfjRchDOPXLMcA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35},
     {id:302,
        longitude:102.699267,
        latitude:25.053036,
        title:"麦田书店",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzjibaQJic3X132YxZmCpRRSrOB6MAtTcxviaa8QAfCQc3zJia7bJKjKjapNg2IdHQ9QeRfjRchDOPXLMcA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35},
      {id:303,
        longitude:116.053365,
        latitude:39.879486,
        title:"单向空间·檀谷店",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzjibaQJic3X132YxZmCpRRSrOB6MAtTcxviaa8QAfCQc3zJia7bJKjKjapNg2IdHQ9QeRfjRchDOPXLMcA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35},

      {id:304,
        longitude:116.516546,
        latitude:39.966194,
        title:"单向空间(郎园Station店)",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzjibaQJic3X132YxZmCpRRSrOB6MAtTcxviaa8QAfCQc3zJia7bJKjKjapNg2IdHQ9QeRfjRchDOPXLMcA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35},

      {id:305,
        longitude:118.773707,
        latitude:32.050783,
        title:"先锋书店(五台山总店)",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzjibaQJic3X132YxZmCpRRSrOB6MAtTcxviaa8QAfCQc3zJia7bJKjKjapNg2IdHQ9QeRfjRchDOPXLMcA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35},
      {id:306,
        longitude:102.465454,
        latitude:24.918462,
        title:"安宁市图书馆(新馆)",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzjibaQJic3X132YxZmCpRRSrOB6MAtTcxviaa8QAfCQc3zJia7bJKjKjapNg2IdHQ9QeRfjRchDOPXLMcA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35},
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
  const locationName = marker.recommend 
    ? marker.title + " - 推荐：" + marker.recommend 
    : marker.title
  wx.openLocation({
    latitude: marker.latitude,
    longitude: marker.longitude,
    name: locationName,
    scale: 18
  })
},
  // 返回首页
  goHome() {
    wx.reLaunch({ url: '/pages/index/index' })
  }
})