function l(i){let o=new Set;return i.trim().split(/\r?\n/).slice(1).map(n=>{let[e,t,a,m]=n.split(","),r=Number(a),c=e+"/"+t;if(!t||!m||!Number.isFinite(r)||r<=0||o.has(c))throw Error("钻石估值目录中存在无效物品");return o.add(c),{id:c,group:e,name:t,price:r,icon:m}})}function _(i,o){return i.reduce((e,t)=>{let a=o[t.id];return Number.isSafeInteger(a)&&a>0?e+Math.round(t.price*100)*a:e},0)/100}var p={relic:"核心类/Relic Core",transmute:"核心类/Xeno Transmute Core",awakening:"核心类/Awakening Core",chips:"核心类/Resonance Chip",shards:"特工/S Shard",e:"S 装备/Eternal Core",v:"S 装备/Void Core",c:"S 装备/Chaos Core"};function g(i,o){let n=Object.fromEntries(Object.keys(p).map(e=>[p[e],o[e]??0]));return _(i,n)}var h=`分类,原站物品名,单件钻石估值,图标相对路径
核心类,Relic Core,15100,game/main_uitop_currency/equip_ssstone.webp
核心类,Awakening Core,15200,game/player_icon_ui/wake_core.webp
核心类,Resonance Chip,16300,game/uicommon/harmony_chip.webp
核心类,Legendary Collectible Selector,17000,game/item_collection/collection_choose_11.webp
核心类,Supreme Collectible Choice Pack,29000,game/item_collection/collection_choose_16.webp
核心类,Xeno Pet Core,17200,game/uicommon/spet_core.webp
核心类,Core Chest,17200,game/uicommon/seniorselect_box1.webp
核心类,Core Chest Essence,1720,game/uicommon/seniorselect_box1_shard.webp
核心类,Xeno Transmute Core,20100,game/equip_refinement/surpass_core.webp
S 装备,S Choice,2000,game/item_equip_box/equip_choose_s_4.webp
S 装备,Eternal Selector,1700,game/item_equip_box/equip_choose_s1_4.webp
S 装备,Void Selector,1700,game/item_equip_box/equip_choose_s2_4.webp
S 装备,Chaos Selector,1900,game/item_equip_box/equip_choose_s3_4.webp
S 装备,Random S,1600,game/item_equip_box/equip_drop_s.webp
S 装备,Eternal Core,170,game/main_uitop_currency/equip_remould_eternity_stone.webp
S 装备,Void Core,170,game/main_uitop_currency/equip_remould_destory_stone.webp
S 装备,Chaos Core,180,game/main_uitop_currency/equip_remould_chaosl_stone.webp
科技,Red Resonance Core Choice,17000,game/uicommon/select_box1_resonance_accessory.webp
科技,Resonance Chip Choice,16300,game/uicommon/select_box_resonance_accessory.webp
科技,Epic Choice,2500,game/item_accessory/accessory_choose_7.webp
科技,Random Epic Part,2000,game/item_accessory/accessory_drop.webp
科技,Excellent Tech Selector,500,game/item_accessory/accessory_choose_4.webp
科技,Random Excellent Tech,420,game/item_accessory/accessory_drop.webp
科技,Random Blue Tech,140,game/item_accessory/accessory_drop.webp
科技,Random Green Tech,46,game/item_accessory/accessory_drop.webp
科技,Random Parts Crate (Master),230,game/item_accessory/accessory_drop3.webp
收藏品,Advanced Collectors Heart,566.67,game/collection_piece/shoucangpinhuangxin.webp
收藏品,Specific Legendary Collectible,15100,game/item_collection/collection_drop_11.webp
收藏品,Epic Collectible Selector,2000,game/item_collection/collection_choose_7.webp
收藏品,Random Epic Collectible,1750,game/item_collection/collection_drop_7.webp
收藏品,Event Collectible,630,game/collection_icon/34_shenmixing.webp
收藏品,Excellent Collectible Selector,330,game/item_collection/collection_choose_4.webp
收藏品,Random Excellent Collectible,330,game/item_collection/collection_drop_4.webp
收藏品,Legend Collectible Deconstructor,8000,game/collection_piece/collection_red_reset.webp
特工,Matrix Energy,1900,game/uicommon/matrix_team_icon.webp
特工,Awakening Core Chest,15200,game/uicommon/select_box_agent_awaken.webp
特工,S Shard,100,game/player_icon_ui/frag_9.webp
特工,SP Survivor Omnishard,260,game/player_icon_ui/frag_21.webp
特工,Reset Vial,1800,game/uicommon/hero_reset.webp
特工,Survivor Shard Selector,40,game/player_icon_ui/frag_s.webp
特工,Random Survivor Shard,20,game/player_icon_ui/frag_r.webp
特工,Oil (Pre-Synergy),0.12,game/main_uitop_currency/hero_exp.webp
特工,Oil (Post-Synergy),0.02,game/main_uitop_currency/hero_exp.webp
特工,Survivor Outfit (Full Set),1300,game/attachment_ui/head_5091.webp
钥匙,Army Crate Key,35,game/item_common/currency_diamond_box_small.webp
钥匙,S Key,68,game/item_common/currency_diamond_box_special.webp
钥匙,Collectible Key,170,game/item_common/collection_key.webp
钥匙,Tech Part Key,190,game/item_common/accessory_key.webp
钥匙,EDF Key,40,game/item_common/currency_diamond_box_large.webp
钥匙,Pet Key,65,game/item_common/pet_key_small.webp
钥匙,Pawerful Pet Key,140,game/item_common/pet_key_large.webp
宠物,Xeno Pet Elixir,10000,game/uicommon/spet_assist_reset.webp
宠物,Xeno Core Chest,17200,game/uicommon/hero_petselect_box.webp
宠物,Awakening Crystal Choice Chest,6000,game/uicommon/select_box_pet_awaken.webp
宠物,Xeno Pet Crystal,1.7,game/uicommon/spet_gem.webp
宠物,Awakening Crystal,400,game/pet_icon/pet_stone.webp
宠物,Xeno Pet Chest,1400,game/item_pet/pet_choose_16.webp
宠物,Xeno Pet Form Shard Choice Pack,950,game/pet_icon/spet_choose_piece.webp
宠物,Sheriff Clucker Form Shard,950,pet_forms/sheriff_clucker.webp
宠物,Mascot Cappy Form Shard,950,pet_forms/mascot_cappy.webp
宠物,Navy Puffo Form Shard,950,pet_forms/navy_puffo.webp
宠物,Epic Pet Chest,2176,game/item_pet/pet_choose_7.webp
宠物,Random Epic Pet,1500,game/item_pet/pet_drop_0.webp
宠物,Excellent Pet Chest,272,game/item_pet/pet_choose_4.webp
宠物,Random Better Pet,87,game/item_pet/pet_drop_0.webp
宠物,Random Good Pet,29,game/item_pet/pet_drop_0.webp
宠物,Better Pet Chest,85,game/item_pet/pet_choose_3.webp
宠物,Random Excellent Pet,275,game/item_pet/pet_drop_0.webp
宠物,Pet Cookie,0.06,game/main_uitop_currency/peti_ui_merchant_pet_exp_item1.webp
宠物,Epic Pet Toy Chest,30,game/item_pet/pet_toy_choose_7.webp
宠物,Random Epic Pet Toy,30,game/item_pet/pet_toy_drop_7.webp
宠物,Random Pet Toy (Master),6.3,game/item_pet/pet_toy_drop.webp
宠物,Excellent Pet Toy Chest,10,game/item_pet/pet_toy_choose_4.webp
宠物,Random Excellent Pet Toy,10,game/item_pet/pet_toy_drop_4.webp
宠物,Blue Pet Toy Chest,2,game/item_pet/pet_toy_choose_3.webp
宠物,Random Blue Pet Toy,2,game/item_pet/pet_toy_drop_3.webp
载具,Doomsteed Shard,1500,game/vehicle/jiangshima.webp
载具,Tech Hoverboard Shard,300,game/vehicle/penqihuaban.webp
载具,Electric Scooter Shard,200,game/vehicle/pinghengche.webp
载具,Component Crate Key,350,game/item_common/currency_vehicle_box.webp
载具,Refine Essence,0.5,game/vehicle/xilianshi.webp
载具,Legend Mount Shard Choice,1500,game/item_equip_box/vehicle_choose_8.webp
载具,Excellent Component Choice,680,game/item_equip_box/vehicle_choose_3.webp
载具,Epic Component Choice Pack,2720,game/item_equip_box/vehicle_choose_5.webp
载具,Legend Component Choice,24480,game/item_equip_box/vehicle_choose_7.webp
门票,Special Op Ticket,0.53,game/uicommon/special_ops_ticket.webp
门票,Mine Challenge Ticket,10,game/uicommon/daily_ticket.webp
活动货币,Hourglass · Time Disc Clash,0.37,game/circular_disk/token.webp
活动货币,Hourglass Ticket · Time Disc Clash,100,game/circular_disk/ticket.webp
活动货币,Research Note · Magic Plant,0.33,game/kitchen/token.webp
活动货币,Magic Rod · Magic Plant,300,game/kitchen/ticket.webp
活动货币,Heart · Lucky Gacha Egg,2.79,game/gashapon/ticket.webp
活动货币,Gacha Egg Coin · Lucky Gacha Egg,200,game/gashapon/token.webp
活动货币,Coins · Flash Sale Mart,0.02,game/supermarket_sale/token.webp
活动货币,Guide Coupon · Flash Sale Mart,300,game/supermarket_sale/ticket.webp
活动货币,Fishing Points · Wintry Waters Carnival,0.07,game/fishing/fishing_main/icon_fishpoint.webp
活动货币,Broken Fishing Line · Wintry Waters Carnival,100,game/fishing/fishing_main/icon_fishline.webp
活动货币,Emperor Fish Proof · Wintry Waters Carnival,851,game/fishing/fishing_main/icon_fishking.webp
活动货币,Fishing Lure · Wintry Waters Carnival,100,game/fishing/fishing_main/icon_fishbait.webp
活动货币,Star Tree · Christmas Lucky Surge,0.05,game/winter_double_luck/t_christmas_tree.webp
活动货币,Mittens · Christmas Lucky Surge,80,game/winter_double_luck/t_glove.webp
活动货币,Shopping Bag · Button Party,0.21,game/treasure_hunting/icon_xiaohuangya.webp
活动货币,Needlework Ticket · Button Party,120,game/treasure_hunting/quan.webp
活动货币,Random Dice · Kite Flyer Board,200,game/rich_man/rich_man_main/tu_biao_shai_zi.webp
活动货币,High Fashion Badge · Fashion Show,3.93,game/anniversary_poker/token_2.webp
活动货币,Fashion Badge · Fashion Show,0.22,game/anniversary_poker/token_1.webp
活动货币,Style Cam · Fashion Show,60,game/anniversary_poker/ticket.webp
活动货币,Snowflake · Frozen Realm Adventure,0.27,game/roll_deck/token.webp
活动货币,Ice Pick · Frozen Realm Adventure,60,game/roll_deck/ticket.webp
活动货币,Corn · Goldfall Grid,0.11,game/grid_clear/token.webp
活动货币,Golden Leaf · Goldfall Grid,300,game/grid_clear/ticket.webp
活动货币,Magic Coin · Magic Ladder,0.91,game/grid_based/point_icon.webp
活动货币,Dice · Magic Ladder,300,game/grid_based/newticket.webp
活动货币,Party Goodwill · Floral Workshop,0.09,game/gourmet/icon_token.webp
活动货币,Flower Coupon · Floral Workshop,40,game/gourmet/ticket.webp
活动货币,Snack Giftbox · Snack Pinball Treasure,0.4,game/plinko/token.webp
活动货币,Snack Ticket · Snack Pinball Treasure,40,game/plinko/ticket.webp
活动货币,Candy · Castle Cards,0.57,game/pokerv1/token.webp
活动货币,Pumpkin · Castle Cards,80,game/pokerv1/ticket.webp
活动货币,Drifting Bottle · Beach Treasure Hunt,1.41,game/roll_grid/token.webp
活动货币,Toy Spade · Beach Treasure Hunt,120,game/roll_grid/ticket.webp
活动货币,Normal Film · Time Puzzle,1.33,game/puzzle/token.webp
活动货币,Photo Album · Time Puzzle,100,game/puzzle/ticket.webp
活动货币,Blue Shell · Autumn Seabed Exploration,2.13,game/diving/tu_biao_bei_ke_lan.webp
活动货币,Yellow Shell · Autumn Seabed Exploration,2.14,game/diving/tu_biao_bei_ke_huang.webp
活动货币,Electro Jellyfish · Autumn Seabed Exploration,100,game/diving/tubiao.webp
活动货币,Surprise Chain Coupon,21.6,game/start_end/ticket.webp
活动货币,Coconut Ticket,300,game/golden_autumn_party/guanjunliquan.webp
活动货币,Time Hourglass,80,game/anniversary_order/ticket.webp
活动货币,Birthday Crown Tickets,120,game/treasure_hunting/quan.webp
活动货币,Fishing Lure,100,game/fishing/fishing_main/icon_fishbait.webp
`;export{h as a,l as b,_ as c,p as d,g as e};
