import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-customer-detail',
  templateUrl: './customer-detail.component.html',
  styleUrls: ['./customer-detail.component.scss']
})
export class CustomerDetailComponent implements OnInit {
  customerId!: string;
  customer: any;
  selectedCustomer: any;

  customerInfo = [
    {
      id: '0001',
      name: '田中 太郎',
      transactions: [
        { day: '2025-11-01', product: '冷蔵庫', price: 5000, payment_method: 'credit', other: '初来店' },
        { day: '2025-11-10', product: 'テレビ', price: 6000, payment_method: 'cash', other: '買い替え' },
        { day: '2025-12-01', product: '洗濯機', price: 4800, payment_method: 'credit', other: '年末セール' },
        { day: '2026-01-05', product: '掃除機', price: 3200, payment_method: 'credit', other: 'クーポン利用' },
        { day: '2026-02-10', product: '電子レンジ', price: 3000, payment_method: 'bank_transfer', other: '家族用' }
      ]
    },
    {
      id: '0002',
      name: '佐藤 花子',
      transactions: [
        { day: '2025-11-02', product: 'エアコン', price: 8000, payment_method: 'credit', other: '暑さ対策' },
        { day: '2025-11-15', product: '扇風機', price: 2000, payment_method: 'cash', other: '予備' },
        { day: '2025-12-05', product: '加湿器', price: 2500, payment_method: 'bank_transfer', other: '冬対策' },
        { day: '2026-01-12', product: 'ヒーター', price: 4500, payment_method: 'credit', other: '暖房器具' },
        { day: '2026-02-20', product: '空気清浄機', price: 4000, payment_method: 'credit', other: '花粉対策' }
      ]
    },
    {
      id: '0003',
      name: '鈴木 一郎',
      transactions: [
        { day: '2025-11-03', product: '炊飯器', price: 2800, payment_method: 'cash', other: '新生活' },
        { day: '2025-11-20', product: 'フライパン', price: 1500, payment_method: 'credit', other: '料理用' },
        { day: '2025-12-08', product: '包丁セット', price: 3500, payment_method: 'credit', other: 'プレゼント' },
        { day: '2026-01-18', product: '電子ケトル', price: 2000, payment_method: 'cash', other: '買い足し' },
        { day: '2026-02-25', product: 'トースター', price: 2300, payment_method: 'credit', other: '朝食用' }
      ]
    },
    {
      id: '0004',
      name: '高橋 美咲',
      transactions: [
        { day: '2025-11-04', product: 'スマートフォン', price: 9800, payment_method: 'credit', other: '機種変更' },
        { day: '2025-11-22', product: 'スマホケース', price: 1200, payment_method: 'cash', other: '新しい色' },
        { day: '2025-12-15', product: 'イヤホン', price: 1800, payment_method: 'credit', other: '通勤用' },
        { day: '2026-01-25', product: 'タブレット', price: 7500, payment_method: 'bank_transfer', other: '仕事用' },
        { day: '2026-03-01', product: '充電器', price: 1500, payment_method: 'credit', other: '予備' }
      ]
    },
    {
      id: '0005',
      name: '山本 健太',
      transactions: [
        { day: '2025-11-05', product: 'パソコン', price: 10000, payment_method: 'credit', other: '仕事用' },
        { day: '2025-11-25', product: 'マウス', price: 800, payment_method: 'cash', other: '買い替え' },
        { day: '2025-12-20', product: 'キーボード', price: 1200, payment_method: 'credit', other: '静音タイプ' },
        { day: '2026-01-28', product: 'モニター', price: 7000, payment_method: 'bank_transfer', other: 'デュアル用' },
        { day: '2026-03-03', product: '外付けHDD', price: 4000, payment_method: 'credit', other: 'バックアップ用' }
      ]
    },
    {
      id: '0006',
      name: '伊藤 さくら',
      transactions: [
        { day: '2025-11-06', product: 'プリンター', price: 4200, payment_method: 'cash', other: '在宅勤務用' },
        { day: '2025-11-30', product: 'コピー用紙', price: 600, payment_method: 'credit', other: '補充' },
        { day: '2025-12-22', product: 'インク', price: 1500, payment_method: 'credit', other: 'カラーセット' },
        { day: '2026-02-01', product: 'スキャナー', price: 3800, payment_method: 'credit', other: '資料取り込み' },
        { day: '2026-03-05', product: 'ラベルプリンタ', price: 2700, payment_method: 'credit', other: '整理整頓' }
      ]
    },
    {
      id: '0007',
      name: '中村 海斗',
      transactions: [
        { day: '2025-11-07', product: 'ゲーム機', price: 7200, payment_method: 'credit', other: '新発売' },
        { day: '2025-12-01', product: 'ゲームソフト', price: 6500, payment_method: 'credit', other: '人気タイトル' },
        { day: '2025-12-25', product: 'コントローラー', price: 3000, payment_method: 'cash', other: '予備' },
        { day: '2026-01-30', product: 'ヘッドセット', price: 2500, payment_method: 'credit', other: 'ボイスチャット用' },
        { day: '2026-03-10', product: 'ゲーミングチェア', price: 15000, payment_method: 'credit', other: '長時間プレイ対応' }
      ]
    },
    {
      id: '0008',
      name: '小林 美優',
      transactions: [
        { day: '2025-11-08', product: 'ネイルキット', price: 2000, payment_method: 'cash', other: '趣味用' },
        { day: '2025-12-03', product: 'メイクブラシ', price: 1800, payment_method: 'credit', other: '新調' },
        { day: '2025-12-28', product: 'スキンケアセット', price: 3500, payment_method: 'bank_transfer', other: '冬対策' },
        { day: '2026-02-08', product: '美容家電', price: 5000, payment_method: 'credit', other: 'クーポン使用' },
        { day: '2026-03-12', product: '香水', price: 3200, payment_method: 'cash', other: '自分へのご褒美' }
      ]
    },
    {
      id: '0009',
      name: '加藤 健',
      transactions: [
        { day: '2025-11-09', product: 'DIY工具セット', price: 4000, payment_method: 'credit', other: '新居用' },
        { day: '2025-12-05', product: '電動ドライバー', price: 2800, payment_method: 'credit', other: '木工用' },
        { day: '2025-12-30', product: '工具箱', price: 1500, payment_method: 'cash', other: '整理用' },
        { day: '2026-02-12', product: 'ハンマー', price: 900, payment_method: 'credit', other: '予備' },
        { day: '2026-03-15', product: 'のこぎり', price: 1100, payment_method: 'bank_transfer', other: '棚作成用' }
      ]
    },
    {
      id: '0010',
      name: '渡辺 友里',
      transactions: [
        { day: '2025-11-10', product: '料理本', price: 1200, payment_method: 'cash', other: '初心者用' },
        { day: '2025-12-07', product: '調味料セット', price: 1800, payment_method: 'credit', other: '贈り物' },
        { day: '2025-12-31', product: '鍋セット', price: 4000, payment_method: 'credit', other: '年越し用' },
        { day: '2026-02-18', product: '食器セット', price: 2200, payment_method: 'credit', other: '新調' },
        { day: '2026-03-20', product: 'お弁当箱', price: 1600, payment_method: 'cash', other: '春からの新生活' }
      ]
    },
    {
      id: '0011',
      name: '松本 翔',
      transactions: [
        { day: '2025-11-11', product: 'スーツ', price: 12000, payment_method: 'credit', other: '仕事用' },
        { day: '2025-12-10', product: '革靴', price: 8000, payment_method: 'cash', other: 'フォーマル' },
        { day: '2026-01-01', product: 'ネクタイ', price: 2500, payment_method: 'credit', other: '初売り' },
        { day: '2026-02-22', product: 'シャツ3枚セット', price: 4500, payment_method: 'credit', other: 'まとめ買い' },
        { day: '2026-03-25', product: 'ビジネスバッグ', price: 9000, payment_method: 'credit', other: '新調' }
      ]
    },
    {
      id: '0012',
      name: '森本 花',
      transactions: [
        { day: '2025-11-12', product: '英会話教材', price: 6000, payment_method: 'bank_transfer', other: '勉強用' },
        { day: '2025-12-12', product: 'オンライン講座', price: 8000, payment_method: 'credit', other: 'スキルアップ' },
        { day: '2026-01-10', product: '参考書', price: 3000, payment_method: 'cash', other: '自己学習' },
        { day: '2026-02-28', product: '学習机', price: 10000, payment_method: 'credit', other: '新調' },
        { day: '2026-03-30', product: 'ホワイトボード', price: 3500, payment_method: 'credit', other: '効率化' }
      ]
    }
  ];

  pageSizeOptions=[1,3,5];
  itemsPerPage = 1;
  currentPage = 1;


  constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {

    // URLパラメータからIDを取得
    this.customerId = this.route.snapshot.paramMap.get('id')!;

    //選択された顧客情報を取得
    this.selectedCustomer = this.customerInfo.find(c => c.id === this.customerId);

  }

}
