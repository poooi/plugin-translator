import { getShips, getSlotitems, getUseitems, ShipAffix, Start2 } from './kc3'

const start2: Start2 = {
  api_mst_ship: [
    { api_id: 143, api_name: '武蔵', api_yomi: 'むさし' },
    { api_id: 546, api_name: '武蔵改二', api_yomi: 'むさし' },
    { api_id: 516, api_name: 'Ташкент', api_yomi: 'タシュケント' },
    { api_id: 395, api_name: 'Ташкент改', api_yomi: 'タシュケント' },
    { api_id: 645, api_name: '宗谷', api_yomi: 'そうや' },
    { api_id: 699, api_name: '宗谷', api_yomi: 'そうや' },
    { api_id: 900, api_name: '新艦', api_yomi: 'しんかん' },
  ],
  api_mst_slotitem: [{ api_id: 2, api_name: '12.7cm連装砲', api_yomi: '' }],
  api_mst_useitem: [{ api_id: 1, api_name: '高速修復材', api_yomi: '' }],
  api_mst_stype: [],
  api_mst_slotitem_equiptype: [],
}

const affix: ShipAffix = {
  suffixes: { 改二: '改二', 改: '改' },
  prefixes: {},
  yomi: {},
  byId: { 645: '宗谷-灯塔补给', 699: '宗谷-特务舰' },
}

describe('KC3 Chinese data', () => {
  beforeEach(() => {
    jest.spyOn(console, 'log').mockImplementation(() => undefined)
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('builds remodel names from a base name and Chinese suffixes', () => {
    const ships = getShips(
      start2,
      { 武蔵: '武藏', Ташкент: '塔什干', 宗谷: '宗谷' },
      affix,
      {},
      'zh-CN',
    )
    expect(ships).toMatchObject({
      武蔵: '武藏',
      武蔵改二: '武藏改二',
      Ташкент: '塔什干',
      Ташкент改: '塔什干改',
      宗谷_645: '宗谷-灯塔补给',
      宗谷_699: '宗谷-特务舰',
    })
  })

  it('leaves untranslated ships out so poi falls back to the Japanese name', () => {
    const ships = getShips(start2, { 武蔵: '武藏' }, affix, {}, 'zh-TW')
    expect(ships).not.toHaveProperty('新艦')
    expect(console.log).toHaveBeenCalledWith(
      expect.stringContaining('[zh-TW] no translation for ship 新艦'),
    )
  })

  it('keeps existing translations over KC3 ones', () => {
    const ships = getShips(start2, { 武蔵: '武藏' }, affix, { 武蔵: '武藏（手动）' }, 'zh-CN')
    expect(ships.武蔵).toBe('武藏（手动）')
  })

  it('translates equipment and use items', () => {
    expect(getSlotitems(start2, { '12.7cm連装砲': '12.7cm聯裝炮' }, {}, false, 'zh-TW')).toEqual({
      '12.7cm連装砲': '12.7cm聯裝炮',
    })
    expect(getUseitems(start2, ['', '高速修复材'], {}, 'zh-CN')).toEqual({
      高速修復材: '高速修复材',
    })
  })
})
