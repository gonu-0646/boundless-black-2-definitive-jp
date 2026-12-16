/* =====================================================================
   Definitive Edition 日本語化 Webパッチャーの設定ファイル
   （本家 Boundless Black 2 用のパッチャーとは別のページ・別のパッチです）

   - bases    : 日本語化なしの Definitive Edition のROM
   - versions : そのROMに当てるパッチ（先頭が最新＝既定）
   - direct   : Definitive Edition を通さず直接当てられるROM（日本版ブラック2）
   - probes   : ROMの種類を見分けるための「固定位置の 32 バイト」
                 kinds に並ぶ全種類で、全プローブが一致した種類だけを採用します。
   ===================================================================== */
window.PATCHER_CONFIG = {
	expectedSize: 536870912,      /* 512 MB */
	expectedCode: 'IMWE',         /* Boundless Black 2 のゲームコード（Definitive Edition も同じ） */

	/* 判別結果の種類。def = Definitive Edition（日本語化なし）、d71 = 日本語化済み ver1.4.0、d72 = ver1.4.1 */
	kinds: ['def', 'd71', 'd72', 'd73', 'd76', 'd77', 'd78', 'd79'],
	latest: 'd79',
	bases: { def: { name: 'Definitive Edition（v1.1.0.5）', latestOnly: true } },

	/* 画面に出す版の呼び方（id → 表示名） */
	names: { d71: 'ver1.4.0', d72: 'ver1.4.1（修正前）', d73: 'ver1.4.1', d76: 'ver1.4.2（修正前）', d77: 'ver1.4.2', d78: 'ver1.4.3（修正前）', d79: 'ver1.4.3' },

	versions: [
		{ id: 'd79', label: 'ver1.4.3（最新）', file: 'boundless-black-2-definitive-jp-ver1.4.3.xdelta', out: 'bb2-jp-definitive-ver1.4.3.nds' },
		{ id: 'd73', label: 'ver1.4.1（旧版）', file: 'boundless-black-2-definitive-jp-ver1.4.1.xdelta', out: 'bb2-jp-definitive-ver1.4.1.nds' },
		{ id: 'd71', label: 'ver1.4.0（旧版）', file: 'boundless-black-2-definitive-jp-ver1.4.0.xdelta', out: 'bb2-jp-definitive-ver1.4.0.nds' }
	],

	updates: {
		d78: { to: 'd79', file: 'boundless-black-2-definitive-jp-ver1.4.3-old-to-ver1.4.3.xdelta', out: 'bb2-jp-definitive-ver1.4.3.nds' },
		d77: { to: 'd79', file: 'boundless-black-2-definitive-jp-ver1.4.2-to-ver1.4.3.xdelta', out: 'bb2-jp-definitive-ver1.4.3.nds' },
		d76: { to: 'd79', file: 'boundless-black-2-definitive-jp-ver1.4.2-old-to-ver1.4.3.xdelta', out: 'bb2-jp-definitive-ver1.4.3.nds' },
		d73: { to: 'd79', file: 'boundless-black-2-definitive-jp-ver1.4.1-to-ver1.4.3.xdelta', out: 'bb2-jp-definitive-ver1.4.3.nds' },
		d72: { to: 'd79', file: 'boundless-black-2-definitive-jp-ver1.4.1-old-to-ver1.4.3.xdelta', out: 'bb2-jp-definitive-ver1.4.3.nds' },
		d71: { to: 'd79', file: 'boundless-black-2-definitive-jp-ver1.4.0-to-ver1.4.3.xdelta', out: 'bb2-jp-definitive-ver1.4.3.nds' }
	},

	/* 本家を通さずに、直接 最新版を作れるROM（ゲームコード → パッチ）
	   probes は固定位置の 32 バイト。全部一致したときだけ当てる（0x13583000 は出回っている不良ダンプと分けるため）。 */
	direct: {
		IREJ: {
			kind: 'b2jp',
			name: '日本版『ポケットモンスター ブラック2』',
			to: 'd79',
			file: 'boundless-black-2-definitive-jp-ver1.4.3-from-jp-black2.xdelta',
			out: 'bb2-jp-definitive-ver1.4.3.nds',
			sizeText: '約79MB',
			probes: [
				{ offset: 0x0,        hex: '504f4b454d4f4e20423200004952454a303102000c0000000000000003000100' },
				{ offset: 0x8000000,  hex: '222126220000000000fc070000e000e480fe8000212622216aa9050000e400ea' },
				{ offset: 0x13583000, hex: 'c9f4ce8e53594a05aa4f971166ad7ff86f0f261c6b4cfd97a56a4f2b0a5488ba' },
				{ offset: 0x18000000, hex: 'ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff' }
			]
		}
	},

	/* 本家以外のROMを選んだときの案内に使うゲームコード */
	knownCodes: {
		IREO: 'US版『ポケットモンスター ブラック2』（無改造）',
		IRDO: 'US版『ポケットモンスター ホワイト2』',
		IRDJ: '日本版『ポケットモンスター ホワイト2』'
	},

	links: {
		officialPatcher: 'https://rep0mancer.github.io/boundless-black-2-graf-keks-definitive-edition/',
		officialSite: 'https://pokemonboundlessblack2.com/',
		repo: 'https://github.com/gonu-0646/boundless-black-2-definitive-jp',
		x: 'https://x.com/gonu_0646'
	},

	/* 測定元：Definitive Edition 原本（def）と、日本語化済み ver1.4.0（d71）・ver1.4.1（d72）の実ROM。
	   最初の 2 個はテキストの表の位置で、未公開のビルドを d71 と取り違えないためのもの。
	   最後の 1 個は手持ち画面（overlay 165）の中で、d72 と d73（ver1.4.1 の差し替え版）を分けるためのもの。
	   最後の 1 個は、d76（ver1.4.2）をこれまでの全種類と分けるためのもの。
	   さらに最後の 1 個は、d77（ver1.4.2 の差し替え版）と d76 を分けるためのもの。
	   いちばん最後の 1 個は、d78（ver1.4.3）とそれまでの全種類を分けるためのもの。
	   その次の 1 個は、d79（ver1.4.3 の差し替え版）と d78 たちを分けるためのもの。 */
	probes: [
		{ offset: 0x3644e0,
			def: '0000da04d4d3da0400642304cc837d040074b2089871e10800b4560940f4160c',
			d71: '0000da04d4d3da0460632304a82d620430043f05980f5b0500b4560940f4160c',
			d72: '0000da04d4d3da0460632304a02d620430043f05d80e5b0500b4560940f4160c',
			d73:  '0000da04d4d3da0460632304a02d620430043f05d80e5b0500b4560940f4160c',
			d76:  '0000da04d4d3da0460632304ac2d620430043f05d80e5b0500b4560940f4160c',
			d77:  '0000da04d4d3da0460632304ac2d620430043f05d40e5b0500b4560940f4160c',
			d78:  '0000da04d4d3da0460632304942d620430043f05d40e5b0500b4560940f4160c',
			d79: '0000da04d4d3da0460632304ac2d620430043f05d40e5b0500b4560940f4160c' },
		{ offset: 0x3645a0,
			def: '00b43610ec3c421000a6bb0c24febb0c0054bc0c74a0bd0c00a2bd0c80acbe0c',
			d71: '00b43610ec3c4210d03c0100289c01000054bc0c74a0bd0c00a2bd0c80acbe0c',
			d72: '00b43610ec3c4210d03c0100149c01000054bc0c74a0bd0c00a2bd0c80acbe0c',
			d73:  '00b43610ec3c4210d03c0100149c01000054bc0c74a0bd0c00a2bd0c80acbe0c',
			d76:  '00b43610ec3c421010a50100680402000054bc0c74a0bd0c00a2bd0c80acbe0c',
			d77:  '00b43610ec3c421010a50100680402000054bc0c74a0bd0c00a2bd0c80acbe0c',
			d78:  '00b43610ec3c421010a50100680402000054bc0c74a0bd0c00a2bd0c80acbe0c',
			d79: '00b43610ec3c421010a50100680402000054bc0c74a0bd0c00a2bd0c80acbe0c' },
		{ offset: 0x4236360,
			def: '26222622001400fcfd0382020024fee3d8022202262226229020e0e213036d02',
			d71: '4e415243feff000148ca3e0010000300425441468c0f0000f001000000000000',
			d72: '4e415243feff000140ca3e0010000300425441468c0f0000f001000000000000',
			d73:  '4e415243feff000140ca3e0010000300425441468c0f0000f001000000000000',
			d76:  '4e415243feff00014cca3e0010000300425441468c0f0000f001000000000000',
			d77:  '4e415243feff00014cca3e0010000300425441468c0f0000f001000000000000',
			d78:  '4e415243feff000134ca3e0010000300425441468c0f0000f001000000000000',
			d79: '4e415243feff00014cca3e0010000300425441468c0f0000f001000000000000' },
		{ offset: 0x4400000,
			def: 'b673b59ef2f4c9a63dc7e8074dcf90852ad3f19b81dc86e7533dd6e9a14d5d6e',
			d71: 'b478817346e48025f8e45194db1157f2955df25af96229a098b6a40665854b99',
			d72: 'f8e45194db1157f2955df25af96229a098b6a40665854b993e780273c02bddea',
			d73:  'f8e45194db1157f2955df25af96229a098b6a40665854b993e780273c02bddea',
			d76:  '2185e199b478817346e48025f8e45194db1157f2955df25af96229a098b6a406',
			d77:  '2185e199b478817346e48025f8e45194db1157f2955df25af96229a098b6a406',
			d78:  'f96229a098b6a40665854b993e780273c02bddeac2e45094fa11253dc35dbc95',
			d79: '2185e199b478817346e48025f8e45194db1157f2955df25af96229a098b6a406' },
		{ offset: 0x37ce00,
			def: 'fc93719004989331a0fc9311193019f0e499f80ce00977c1049a20281c0223ff',
			d71: '5d0469570028f8002f0b69d11b10cdf9031071203704e4082833d08f110afb04',
			d72: '04d169570028f8002f69d1021b10cdf903107120370408283933d08f110afb04',
			d73: '04d171570028f8002f69d1021b10cdf903107120370408283933d08f110afb04',
			d76:  '04d171570028f8002f69d1021b10cdf903107120370408283933d08f110afb04',
			d77:  '04d171570028f8002f69d1021b10cdf903107120370408283933d08f110afb04',
			d78:  '04d171570028f8002f69d1021b10cdf903107120370408283933d08f110afb04',
			d79: '04d171570028f8002f69d1021b10cdf903107120370408283933d08f110afb04' },
		{ offset: 0x10860,
			def: '511827f9691e88420301d008132067130035282805d12ff02dff018f0a80042f',
			d71: '68880009b81e00000301d00813206713f0b583b0061c0f1c151c019362f6f0f8',
			d72: '68880009b81e00000301d00813206713f0b583b0061c0f1c151c019362f6f0f8',
			d73: '68880009b81e00000301d00813206713f0b583b0061c0f1c151c019362f6f0f8',
			d76: '68880009b81e00000301d00813206713f8b5051ca8689722c07b6f4901242883',
			d77:  '68880009b81e00000301d00813206713f8b5051ca8689722c07b6f4901242883',
			d78:  '68880009b81e00000301d00813206713f8b5051ca8689722c07b6f4901242883',
			d79: '68880009b81e00000301d00813206713f8b5051ca8689722c07b6f4901242883' },
		{ offset: 0x3644e0,
			def: '0000da04d4d3da0400642304cc837d040074b2089871e10800b4560940f4160c',
			d71: '0000da04d4d3da0460632304a82d620430043f05980f5b0500b4560940f4160c',
			d72: '0000da04d4d3da0460632304a02d620430043f05d80e5b0500b4560940f4160c',
			d73: '0000da04d4d3da0460632304a02d620430043f05d80e5b0500b4560940f4160c',
			d76: '0000da04d4d3da0460632304ac2d620430043f05d80e5b0500b4560940f4160c',
			d77: '0000da04d4d3da0460632304ac2d620430043f05d40e5b0500b4560940f4160c',
			d78:  '0000da04d4d3da0460632304942d620430043f05d40e5b0500b4560940f4160c',
			d79: '0000da04d4d3da0460632304ac2d620430043f05d40e5b0500b4560940f4160c' },
		{ offset: 0x4236350,
			def: '0060006000600060006000600060006026222622001400fcfd0382020024fee3',
			d71: '006000600060006000600060006000604e415243feff000148ca3e0010000300',
			d72: '006000600060006000600060006000604e415243feff000140ca3e0010000300',
			d73: '006000600060006000600060006000604e415243feff000140ca3e0010000300',
			d76: '006000600060006000600060006000604e415243feff00014cca3e0010000300',
			d77: '006000600060006000600060006000604e415243feff00014cca3e0010000300',
			d78: '006000600060006000600060006000604e415243feff000134ca3e0010000300',
			d79: '006000600060006000600060006000604e415243feff00014cca3e0010000300' },
		{ offset: 0x78ce0,
			def: 'a7000000c098190240170400602a000064ae1d0268ae1d02a700000044e80203',
			d71: 'a7000000c098190240170400602a000064ae1d0268ae1d02a700000044e80203',
			d72: 'a7000000c098190240170400602a000064ae1d0268ae1d02a700000044e80203',
			d73: 'a7000000c098190240170400602a000064ae1d0268ae1d02a700000044e80203',
			d76: 'a7000000c098190240170400602a000064ae1d0268ae1d02a700000044e80203',
			d77: 'a7000000c098190240170400602a000064ae1d0268ae1d02a700000044e80203',
			d78: 'a7000000c098190240170400602a000064ae1d0268ae1d02a700000044e80203',
			d79: 'a7000000c098190240170400602a000064ae1d0268ae1d02a7000000bce80203' }
	]
};
