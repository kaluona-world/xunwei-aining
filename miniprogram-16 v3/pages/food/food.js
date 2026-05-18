
Page({
  /**
   * 页面的初始数据
   */
  data: {
    markers:[
      {
        id:1,
        longitude:102.46961,
        latitude:24.91647,
        title:"昆钢肠旺米线（大屯店）",
        recommend:"小碗肠旺米线、小碗香酥面条加甜白酒",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:2,
        longitude:102.46920,
        latitude:24.916762,
        title:"吉祥米线",
        recommend:"小碗焖肉米线加豆干",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:3,
        longitude:102.469584,
        latitude:24.916568,
        title:"萝卜头小锅臭豆腐米线",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:4,
        longitude:102.452020,
        latitude:24.918597,
        title:"大骨小吃",
        recommend:"大碗牛肉卤面",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:5,
        longitude:102.499996,
        latitude:24.925236,
        title:"安宁丹红煮品店",
        recommend:"大碗面条",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:6,
        longitude:102.436877,
        latitude:24.896806,
        title:"虔诚猪脚米线",
        recommend:"大碗米线加冒",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:7,
        longitude:102.475013,
        latitude:24.920442,
        title:"八街土鸡米线",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:8,
        longitude:102.720833,
        latitude:25.0473,
        title:"丁记面馆",
        recommend:"卤面",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35 
      },
      {
        id:9,
        longitude:102.468276,
        latitude:24.914808,
        title:"云南人家",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:10,
        longitude:102.479313,
        latitude:24.938666,
        title:"螳川印象",
        recommend:"木浆子牛肉",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:11,
        longitude:102.43214,
        latitude:24.877175,
        title:"陶巴园毛驴馆",
        recommend:"洋芋、豆腐、小炒、红烧、凉片",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:12,
        longitude:101.55187,
        latitude:25.033133,
        title:"源质原味",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:13,
        longitude:101.492178,
        latitude:24.944683,
        title:"老字号香客园野生菌火锅",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:14,
        longitude:102.589515,
        latitude:24.634278,
        title:"金石锅野生菌",
        recommend:"野生菌火锅、见手青盖牛肝菌炒饭",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:15,
        longitude:102.300833,
        latitude:25.141174,
        title:"丽梅小吃",
        recommend:"糊辣鱼、炸洋芋",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:16,
        longitude:102.411111,
        latitude:25.531054,
        title:"泰和园",
        recommend:"小乳猪肉（煮）、凉拌猪杂",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:17,
        longitude:102.69668,
        latitude:25.045138,
        title:"文惠小吃",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:18,
        longitude:102.705163,
        latitude:25.073061,
        title:"张大妈饭店",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:19,
        longitude:102.756838,
        latitude:25.024255,
        title:"芒市傣味酒庄(金马路店)",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:20,
        longitude:102.649227,
        latitude:25.039233,
        title:"觉正净素食(西山小院)",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:21,
        longitude:102.667392,
        latitude:25.002468,
        title:"德宏傣味(郑家河店)",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:22,
        longitude:102.718451,
        latitude:25.039716,
        title:"云南震庄迎宾馆",
        recommend:"过桥米线",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:23,
        longitude:102.742649,
        latitude:25.068359,
        title:"煤机厂·钱大妈食堂（总店）",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:24,
        longitude:102.557633,
        latitude:24.360966,
        title:"鸿源饭店(玉湖路店)",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:25,
        longitude:102.614445,
        latitude:24.781704,
        title:"伊佳园-昆明牛汤锅",
        recommend:"红烧牛尾巴",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:26,
        longitude:102.73859,
        latitude:25.07989,
        title:"馨香烤屋(北辰店)",
        recommend:"西餐",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:27,
        longitude:102.474700,
        latitude:24.919990,
        title:"八街双双卷粉",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:28,
        longitude:102.4889,
        latitude:24.925548,
        title:"康大妈泡萝卜",
        recommend:"泡小萝卜、泡黄瓜",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:29,
        longitude:102.464233,
        latitude:24.911816,
        title:"胡辣子鸡脚",
        recommend:"藕、洋芋",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:30,
        longitude:102.44961,
        latitude:24.892845,
        title:"云化秘制烧烤",
        recommend:"玫瑰花酒、秘制鸡翅",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:31,
        longitude:102.453225,
        latitude:24.920576,
        title:"宁湖小猪脚烧烤",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:32,
        longitude:102.453258,
        latitude:24.919491,
        title:"牧兰盛昭通小肉串烧烤",
        recommend:"油涮牛肉",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:33,
        longitude:102.492901,
        latitude: 24.932214,
        title:"洋芋烧烤店",
        recommend:"炸洋芋、杂锅菜",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:34,
        longitude:100.306779,
        latitude:25.229844,
        title:"明媚涮饵丝",
        recommend:"涮饵丝",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35 
      },
      {
        id:35,
        longitude:102.68553,
        latitude:25.05224,
        title:"铁路烧烤",
        recommend:"烤虾、牛肉丁",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:36,
        longitude:102.683245,
        latitude:25.031183,
        title:"同心烧烤",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
        width:35,
        height:35
      },
      {
        id:37,
        longitude:100.309615,
        latitude:25.223887,
        title:"范记麻辣人家",
        recommend:"涮菜、麻辣烫",
        iconPath:"https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&from=appmsg.png",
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
    var mapCtx = wx.createMapContext('map');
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
    const marker = this.data.markers.find(m =&gt; m.id === e.markerId)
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
