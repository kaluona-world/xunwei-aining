// pages/adress/mymap.js

Page({
  
  
  data: {
      latitude: 0, // 用户当前位置纬度
      longitude: 0, // 用户当前位置经度
    markers:[
      {
        id:501,
        longitude:102.469274,
        latitude:24.915256,
        title:"大屯综合市场配钥匙",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzjibaQJic3X132YxZmCpRRSrOBL5l5xrZQAlffdbqiaYhyqqQPNffkZ968AbubVMx3IqFDBdUiaj8IJjYg/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },

{
        id:502,
        longitude:102.451389,
        latitude:24.916105,
        title:"宁湖公园足球场",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzjibaQJic3X132YxZmCpRRSrOBL5l5xrZQAlffdbqiaYhyqqQPNffkZ968AbubVMx3IqFDBdUiaj8IJjYg/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },

{
        id:503,
        longitude:102.464708,
        latitude:24.921266,
        title:"骏峰造型",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzjibaQJic3X132YxZmCpRRSrOBL5l5xrZQAlffdbqiaYhyqqQPNffkZ968AbubVMx3IqFDBdUiaj8IJjYg/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },

{
        id:504,
        longitude:102.46326,
        latitude:24.909237,
        title:"安宁红宝莲美发店",//"安宁红宝莲美发店",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzjibaQJic3X132YxZmCpRRSrOBL5l5xrZQAlffdbqiaYhyqqQPNffkZ968AbubVMx3IqFDBdUiaj8IJjYg/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },

{
        id:505,
        longitude:102.486517,
        latitude:24.920718,
        title:"人民广场停车场充电",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzjibaQJic3X132YxZmCpRRSrOBL5l5xrZQAlffdbqiaYhyqqQPNffkZ968AbubVMx3IqFDBdUiaj8IJjYg/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
    ],
  //纬度（默认安宁市大屯片区）
latitude: 24.91647,
//经度
longitude: 102.46961,
  scale: 15,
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
