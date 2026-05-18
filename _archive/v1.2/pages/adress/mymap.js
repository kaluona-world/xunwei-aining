// pages/adress/mymap.js — 综合地图（美食+咖啡+书店+零碎）
const FOOD_ICON = "https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX21lk0zGgqUibk7CfqG4ra8XP3un2V1cAudW2YCsJoRe0OvELu18DtceA/640?wx_fmt=png&amp;from=appmsg.png";
const COFFEE_ICON = "https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2WkZRrXTk1Smg9iczDBpHZM20yIABbv1PaVCI0q0C0FwJge5VbtTic1FQ/640?wx_fmt=png&amp;from=appmsg.png";
const BOOKSTORE_ICON = "https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzjibaQJic3X132YxZmCpRRSrOB6MAtTcxviaa8QAfCQc3zJia7bJKjKjapNg2IdHQ9QeRfjRchDOPXLMcA/640?wx_fmt=png&amp;from=appmsg.png";
const BITS_ICON = "https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzjibaQJic3X132YxZmCpRRSrOBL5l5xrZQAlffdbqiaYhyqqQPNffkZ968AbubVMx3IqFDBdUiaj8IJjYg/640?wx_fmt=png&amp;from=appmsg.png";

Page({
  data: {
    markers: [
      // ===== 美食 (IDs 1-40，来自 food.js) =====
      {id:1, longitude:102.46961, latitude:24.91647, title:"昆钢肠旺米线（大屯店）推荐：小碗肠旺米线、小碗香酥面条加甜白酒", iconPath:FOOD_ICON, width:35, height:35},
      {id:2, longitude:102.46920, latitude:24.916762, title:"吉祥米线 推荐：小碗焖肉米线加豆干", iconPath:FOOD_ICON, width:35, height:35},
      {id:3, longitude:102.469584, latitude:24.916568, title:"萝卜头小锅臭豆腐米线", iconPath:FOOD_ICON, width:35, height:35},
      {id:4, longitude:102.452020, latitude:24.918597, title:"大骨小吃 推荐：大碗牛肉卤面", iconPath:FOOD_ICON, width:35, height:35},
      {id:5, longitude:102.499996, latitude:24.925236, title:"安宁丹红煮品店 推荐：大碗面条", iconPath:FOOD_ICON, width:35, height:35},
      {id:6, longitude:102.436877, latitude:24.896806, title:"虔诚猪脚米线  推荐：大碗米线加冒", iconPath:FOOD_ICON, width:35, height:35},
      {id:7, longitude:102.475013, latitude:24.920442, title:"八街土鸡米线", iconPath:FOOD_ICON, width:35, height:35},
      {id:34, longitude:102.720833, latitude:25.0473, title:"丁记面馆：卤面", iconPath:FOOD_ICON, width:35, height:35},
      {id:14, longitude:102.468276, latitude:24.914808, title:"云南人家", iconPath:FOOD_ICON, width:35, height:35},
      {id:15, longitude:102.479313, latitude:24.938666, title:"螳川印象  推荐：木浆子牛肉", iconPath:FOOD_ICON, width:35, height:35},
      {id:16, longitude:102.43214, latitude:24.877175, title:"陶巴园毛驴馆  推荐：洋芋、豆腐、小炒、红烧、凉片", iconPath:FOOD_ICON, width:35, height:35},
      {id:21, longitude:101.55187, latitude:25.033133, title:"源质原味", iconPath:FOOD_ICON, width:35, height:35},
      {id:22, longitude:101.492178, latitude:24.944683, title:"老字号香客园野生菌火锅", iconPath:FOOD_ICON, width:35, height:35},
      {id:23, longitude:102.589515, latitude:24.634278, title:"金石锅野生菌:野生菌火锅、见手青盖牛肝菌炒饭", iconPath:FOOD_ICON, width:35, height:35},
      {id:24, longitude:102.300833, latitude:25.141174, title:"丽梅小吃：糊辣鱼、炸洋芋", iconPath:FOOD_ICON, width:35, height:35},
      {id:25, longitude:102.411111, latitude:25.531054, title:"泰和园：小乳猪肉（煮）、凉拌猪杂", iconPath:FOOD_ICON, width:35, height:35},
      {id:27, longitude:102.69668, latitude:25.045138, title:"文惠小吃", iconPath:FOOD_ICON, width:35, height:35},
      {id:28, longitude:102.705163, latitude:25.073061, title:"张大妈饭店", iconPath:FOOD_ICON, width:35, height:35},
      {id:29, longitude:102.756838, latitude:25.024255, title:"芒市傣味酒庄(金马路店)", iconPath:FOOD_ICON, width:35, height:35},
      {id:31, longitude:102.649227, latitude:25.039233, title:"觉正净素食(西山小院)", iconPath:FOOD_ICON, width:35, height:35},
      {id:32, longitude:102.667392, latitude:25.002468, title:"德宏傣味(郑家河店)", iconPath:FOOD_ICON, width:35, height:35},
      {id:33, longitude:102.718451, latitude:25.039716, title:"云南震庄迎宾馆：过桥米线", iconPath:FOOD_ICON, width:35, height:35},
      {id:35, longitude:102.742649, latitude:25.068359, title:"煤机厂·钱大妈食堂（总店）", iconPath:FOOD_ICON, width:35, height:35},
      {id:37, longitude:102.557633, latitude:24.360966, title:"鸿源饭店(玉湖路店)", iconPath:FOOD_ICON, width:35, height:35},
      {id:39, longitude:102.614445, latitude:24.781704, title:"伊佳园-昆明牛汤锅：红烧牛尾巴", iconPath:FOOD_ICON, width:35, height:35},
      {id:40, longitude:102.73859, latitude:25.07989, title:"馨香烤屋(北辰店)：西餐", iconPath:FOOD_ICON, width:35, height:35},
      {id:17, longitude:102.474700, latitude:24.919990, title:"八街双双卷粉", iconPath:FOOD_ICON, width:35, height:35},
      {id:18, longitude:102.4889, latitude:24.925548, title:"康大妈泡萝卜  推荐：泡小萝卜、泡黄瓜", iconPath:FOOD_ICON, width:35, height:35},
      {id:19, longitude:102.464233, latitude:24.911816, title:"胡辣子鸡脚  推荐：藕、洋芋", iconPath:FOOD_ICON, width:35, height:35},
      {id:8, longitude:102.44961, latitude:24.892845, title:"云化秘制烧烤 推荐：玫瑰花酒、秘制鸡翅", iconPath:FOOD_ICON, width:35, height:35},
      {id:9, longitude:102.453225, latitude:24.920576, title:"宁湖小猪脚烧烤", iconPath:FOOD_ICON, width:35, height:35},
      {id:10, longitude:102.453258, latitude:24.919491, title:"牧兰盛昭通小肉串烧烤 推荐：油涮牛肉", iconPath:FOOD_ICON, width:35, height:35},
      {id:11, longitude:102.492901, latitude:24.932214, title:"洋芋烧烤店 推荐：炸洋芋、杂锅菜", iconPath:FOOD_ICON, width:35, height:35},
      {id:26, longitude:100.306779, latitude:25.229844, title:"明媚涮饵丝：涮饵丝", iconPath:FOOD_ICON, width:35, height:35},
      {id:30, longitude:102.68553, latitude:25.05224, title:"铁路烧烤：烤虾、牛肉丁", iconPath:FOOD_ICON, width:35, height:35},
      {id:36, longitude:102.683245, latitude:25.031183, title:"同心烧烤", iconPath:FOOD_ICON, width:35, height:35},
      {id:38, longitude:100.309615, latitude:25.223887, title:"范记麻辣人家：涮菜、麻辣烫", iconPath:FOOD_ICON, width:35, height:35},

      // ===== 咖啡 (IDs 101-125，来自 coffee.js) =====
      {id:101, longitude:100.21953, latitude:25.581766, title:"野火咖啡馆(下关人民南路店)", iconPath:COFFEE_ICON, width:35, height:35},
      {id:102, longitude:98.593966, latitude:24.440647, title:"树下咖啡(河东路店)", iconPath:COFFEE_ICON, width:35, height:35},
      {id:103, longitude:98.583892, latitude:24.437004, title:"梅子咖啡", iconPath:COFFEE_ICON, width:35, height:35},
      {id:104, longitude:98.583892, latitude:24.437004, title:"梅子咖啡", iconPath:COFFEE_ICON, width:35, height:35},
      {id:105, longitude:102.708793, latitude:25.037954, title:"Rebon V 好再小院", iconPath:COFFEE_ICON, width:35, height:35},
      {id:106, longitude:102.708793, latitude:25.037954, title:"Rebon V 好再小院", iconPath:COFFEE_ICON, width:35, height:35},
      {id:107, longitude:102.711329, latitude:25.034187, title:"豆酌Douzo咖啡(同仁街店) 推荐：菠萝美式", iconPath:COFFEE_ICON, width:35, height:35},
      {id:108, longitude:102.711351, latitude:25.033853, title:"WARM暖和(同仁街步行街店)", iconPath:COFFEE_ICON, width:35, height:35},
      {id:109, longitude:102.675736, latitude:25.065834, title:"上升五米Five Meters Up", iconPath:COFFEE_ICON, width:35, height:35},
      {id:110, longitude:102.728247, latitude:25.036813, title:"五里咖啡(汇都国际中心店) 推荐：手冲", iconPath:COFFEE_ICON, width:35, height:35},
      {id:111, longitude:102.688754, latitude:25.051192, title:"好事咖啡 House coffee", iconPath:COFFEE_ICON, width:35, height:35},
      {id:112, longitude:102.683161, latitude:25.0409, title:"三千冲咖啡(棕树营店) 推荐：梅子美式+九犀面包", iconPath:COFFEE_ICON, width:35, height:35},
      {id:113, longitude:102.712358, latitude:25.043701, title:"放轻松咖啡馆", iconPath:COFFEE_ICON, width:35, height:35},
      {id:114, longitude:102.698876, latitude:25.046519, title:"山河咖啡 the land coffee", iconPath:COFFEE_ICON, width:35, height:35},
      {id:115, longitude:102.697876, latitude:25.050883, title:"光宗三号咖啡馆 推荐：炸洋芋/炸豌豆粉/碧夏", iconPath:COFFEE_ICON, width:35, height:35},
      {id:116, longitude:100.218687, latitude:25.589825, title:"时光咖啡", iconPath:COFFEE_ICON, width:35, height:35},
      {id:117, longitude:100.218687, latitude:25.589825, title:"时光咖啡", iconPath:COFFEE_ICON, width:35, height:35},
      {id:118, longitude:100.188328, latitude:25.726197, title:"时光咖啡in timeCoffee", iconPath:COFFEE_ICON, width:35, height:35},
      {id:119, longitude:102.70104, latitude:25.044501, title:"闲来咖啡馆(翠丽苑店)", iconPath:COFFEE_ICON, width:35, height:35},
      {id:120, longitude:102.708038, latitude:25.051077, title:"树里喵咖啡", iconPath:COFFEE_ICON, width:35, height:35},
      {id:121, longitude:102.70104, latitude:25.044501, title:"闲来咖啡馆(翠丽苑店)", iconPath:COFFEE_ICON, width:35, height:35},
      {id:122, longitude:102.693311, latitude:25.054789, title:"她家TA CAFE(版筑翠园店)", iconPath:COFFEE_ICON, width:35, height:35},
      {id:123, longitude:102.699018, latitude:25.049547, title:"THEEDGE边界之间", iconPath:COFFEE_ICON, width:35, height:35},
      {id:124, longitude:102.683227, latitude:25.045791, title:"早村20号咖啡", iconPath:COFFEE_ICON, width:35, height:35},
      {id:125, longitude:106.435003, latitude:29.828783, title:"木里咖啡MEMORY COFFEE(龙江花园一期店)", iconPath:COFFEE_ICON, width:35, height:35},

      // ===== 书店 (IDs 301-306，来自 bookstore.js) =====
      {id:301, longitude:99.864935, latitude:26.322395, title:"先锋书店(沙溪白族书局)", iconPath:BOOKSTORE_ICON, width:35, height:35},
      {id:302, longitude:102.699267, latitude:25.053036, title:"麦田书店", iconPath:BOOKSTORE_ICON, width:35, height:35},
      {id:303, longitude:116.053365, latitude:39.879486, title:"单向空间·檀谷店", iconPath:BOOKSTORE_ICON, width:35, height:35},
      {id:304, longitude:116.516546, latitude:39.966194, title:"单向空间(郎园Station店)", iconPath:BOOKSTORE_ICON, width:35, height:35},
      {id:305, longitude:118.773707, latitude:32.050783, title:"先锋书店(五台山总店)", iconPath:BOOKSTORE_ICON, width:35, height:35},
      {id:306, longitude:102.465454, latitude:24.918462, title:"安宁市图书馆(新馆)", iconPath:BOOKSTORE_ICON, width:35, height:35},

      // ===== 零碎 (IDs 501-505，来自 bits.js) =====
      {id:501, longitude:102.469274, latitude:24.915256, title:"大屯综合市场配钥匙", iconPath:BITS_ICON, width:35, height:35},
      {id:502, longitude:102.451389, latitude:24.916105, title:"宁湖公园足球场", iconPath:BITS_ICON, width:35, height:35},
      {id:503, longitude:102.464708, latitude:24.921266, title:"骏峰造型", iconPath:BITS_ICON, width:35, height:35},
      {id:504, longitude:102.46326, latitude:24.909237, title:"安宁红宝莲美发店", iconPath:BITS_ICON, width:35, height:35},
      {id:505, longitude:102.486517, latitude:24.920718, title:"人民广场停车场充电", iconPath:BITS_ICON, width:35, height:35},
    ],
    latitude: 24.91647,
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
          latitude: res.latitude,
          scale: 15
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
