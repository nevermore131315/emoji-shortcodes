// Emoji Shortcodes for Hermes Desktop: type ":sk" for suggestions, or ":skull:" to convert as you close the colon.
// Offline: it reads the emoji list Hermes already ships. No network requests and no config changes.

const ID = 'emoji-shortcodes'
const VERSION = '0.1.0'

const CSS = `
.emoji-shortcodes-list { position: fixed; z-index: 200; min-width: 260px; padding: 4px; border: 1px solid var(--ui-stroke-secondary); border-radius: 12px; background: var(--ui-bg-elevated); color: var(--ui-text-primary); font-size: 14px; line-height: 20px; box-shadow: 0 8px 24px rgb(0 0 0 / .24); }
.emoji-shortcodes-list[hidden] { display: none; }
.emoji-shortcodes-list > div { display: flex; align-items: center; gap: 10px; padding: 5px 8px; border-radius: 8px; cursor: pointer; }
.emoji-shortcodes-list > div:hover { background: var(--ui-control-hover-background); }
.emoji-shortcodes-list > [aria-selected='true'] { background: var(--ui-control-active-background); }
.emoji-shortcodes-list span { width: 22px; font-size: 18px; text-align: center; }
`

// Extra names people type in other chat apps, each pointing at a name in Hermes' bundled list.
const ALIASES =
  'ac=ascension_island ad=andorra ae=flag_ae af=afghanistan ag=antigua_barbuda ai=anguilla airplane_small=small_airplane al=albania am=armenia anger_right=right_anger_bubble ao=angola aq=antarctica ar=argentina archery=bow_and_arrow as=american_samoa at=austria au=australia automobile=car aw=aruba ax=aland_islands az=azerbaijan ba=bosnia_herzegovina baby_angel=angel back_arrow=back back_of_hand=raised_back_of_hand balance_scale=scales bald=no_hair ballot_box_with_ballot=ballot_box basketball_player=person_bouncing_ball bb=barbados bd=bangladesh be=belgium bearded_person=person_bearded beer_mug=beer bellhop_bell=bellhop bf=burkina_faso bg=bulgaria bh=bahrain bi=burundi biohazard_sign=biohazard bj=benin bl=flag_bl blond-haired_man=man_blond_haired blond-haired_woman=woman_blond_haired blond_haired_person=blond_haired bm=bermuda bn=brunei bo=bolivia bottle_with_popping_cork=champagne boxing_gloves=boxing_glove bq=caribbean_netherlands br=brazil brick=bricks bs=bahamas bt=bhutan bullet_train=bullettrain_front bus_stop=busstop bv=bouvet_island bw=botswana by=belarus bz=belize ca=canada call_me=call_me_hand card_box=card_file_box cartwheel=cartwheeling cat=cat_face cat2=cat cc=cocos_islands cf=central_african_republic cg=congo_brazzaville ch=flag_ch champagne_glass=clinking_glasses cheese_wedge=cheese ci=cote_divoire circled_m=m ck=cook_islands clapper_board=clapper clinking_glass=clinking_glasses cloud_lightning=cloud_with_lightning cloud_rain=cloud_with_rain cloud_snow=cloud_with_snow cloud_tornado=tornado cloud_with_tornado=tornado club_suit=clubs cm=cameroon cn=china co=colombia computer=laptop congo=congo_kinshasa couch=couch_and_lamp couple_mm=couple_with_heart_mm couple_with_heart_woman_man=couple_with_heart_mw couple_ww=couple_with_heart_ww couplekiss_mm=kiss_mm couplekiss_ww=kiss_ww cow=cow_face cow2=cow cp=clipperton_island cr=costa_rica cricket_bat_ball=cricket_game cross=latin_cross crying_cat_face=crying_cat cu=cuba curly_haired=curly_hair cv=cape_verde cw=curacao cx=christmas_island cy=cyprus cz=czech_republic dagger_knife=dagger dark_sunglasses=sunglasses de=flag_de derelict_house_building=derelict_house desktop=computer dg=diego_garcia diamond_suit=diamonds dividers=card_index_dividers dj=djibouti dk=denmark dm=dominica do=dominican_republic dog=dog_face dog2=dog double_vertical_bar=pause dove_of_peace=dove down_arrow=arrow_down drool=drooling drum_with_drumsticks=drum dz=algeria e_mail=e-mail ea=ceuta_melilla ec=ecuador ee=estonia eg=egypt eh=flag_eh eight_oclock=clock8 eight_thirty=clock830 eject_symbol=eject eleven_oclock=clock11 eleven_thirty=clock1130 end_arrow=end er=eritrea es=flag_es et=ethiopia eu=european_union euro_banknote=euro expecting_woman=pregnant_woman face_exhaling=exhale face_in_clouds=in_clouds face_palm=facepalm face_with_cowboy_hat=cowboy face_with_open_eyes_and_hand_over_mouth=face_with_open_eyes_hand_over_mouth face_with_rolling_eyes=rolling_eyes face_with_spiral_eyes=dizzy_eyes face_with_symbols_over_mouth=censored family_adult_adult_child=family_aac family_adult_adult_child_child=family_aacc family_adult_child=family_ac family_adult_child_child=family_acc family_man_boy=family_mb family_man_boy_boy=family_mbb family_man_girl=family_mg family_man_girl_boy=family_mgb family_man_girl_girl=family_mgg family_man_woman_boy=family_mwb family_woman_boy=family_wb family_woman_boy_boy=family_wbb family_woman_girl=family_wg family_woman_girl_boy=family_wgb family_woman_girl_girl=family_wgg feet=paw_prints fi=finland first_place=1st five_oclock=clock5 five_thirty=clock530 fj=fiji fk=falkland_islands flag_black=black_flag flag_in_hole=golf flag_white=white_flag flame=fire flan=custard fleur_de_lis=fleur-de-lis flexed_biceps=muscle fm=flag_fm fo=faroe_islands folding_hand_fan=folding_fan fork_and_knife_with_plate=fork_knife_plate four_oclock=clock4 four_thirty=clock430 fr=flag_fr frame_photo=frame_with_picture french_bread=baguette_bread frowning2=white_frowning_face frowning_face=white_frowning_face fuel_pump=fuelpump ga=flag_ga gay_pride_flag=rainbow_flag gb=flag_gb gd=flag_gd ge=flag_ge gem_stone=gem gf=flag_gf gg=flag_gg gh=flag_gh gi=flag_gi ginger_root=ginger gl=flag_gl gm=flag_gm gn=flag_gn goal=goal_net gp=flag_gp gq=equatorial_guinea gr=flag_gr grandma=older_woman grey_exclamation=white_exclamation grey_question=white_question gs=flag_gs gt=flag_gt gu=flag_gu guardsman=guard gw=flag_gw gy=flag_gy hammer_pick=hammer_and_pick hand_splayed=raised_hand_with_fingers_splayed hand_with_index_and_middle_finger_crossed=fingers_crossed hankey=poop head_bandage=face_with_head_bandage headphone=headphones heart_suit=hearts heavy_division_sign=divide heavy_heart_exclamation_mark_ornament=heart_exclamation heavy_minus_sign=minus heavy_multiplication_x=multiplication heavy_plus_sign=plus helmet_with_white_cross=helmet_with_cross hippopotamus=hippo hk=flag_hk hm=flag_hm hn=flag_hn honeybee=bee horse=horse_face hot_beverage=coffee hot_dog=hotdog hot_springs=hotsprings house_buildings=homes hr=croatia ht=flag_ht hu=flag_hu ic=canary_islands ice_hockey=hockey identification_card=id_card ie=flag_ie il=flag_il im=flag_im in=flag_in index_pointing_at_the_viewer=point_forward information=info information_desk_person=person_tipping_hand input_numbers=1234 input_symbols=symbols io=british_indian_ocean_territory iq=flag_iq ir=flag_ir is=flag_is it=flag_it japan=japan_map je=flag_je jm=flag_jm jo=flag_jo joker=black_joker jp=flag_jp karate_uniform=martial_arts_uniform kayak=canoe ke=flag_ke key2=old_key keycap_asterisk=asterisk keycap_ten=ten kg=flag_kg kh=cambodia ki=flag_ki kick_scooter=scooter kiss_man_man=kiss_mm kiss_mark=kiss kiss_woman_man=kiss_mw kitchen_knife=knife kiwi_fruit=kiwi kiwifruit=kiwi km=comoros kn=flag_kn kp=flag_kp kr=flag_kr kw=flag_kw ky=cayman_islands kz=flag_kz la=flag_la lb=flag_lb lc=flag_lc left_arrow=arrow_left left_fist=left_facing_fist li=flag_li liar=lying lifter=person_lifting_weights linked_paperclips=paperclips lk=flag_lk locomotive=steam_locomotive lower_left_ballpoint_pen=pen lower_left_crayon=crayon lower_left_fountain_pen=fountain_pen lower_left_paintbrush=paintbrush lr=flag_lr ls=flag_ls lt=flag_lt lu=flag_lu lv=flag_lv ly=flag_ly ma=flag_ma male_dancer=man_dancing man_beard=man_bearded man_getting_face_massage=man_getting_massage man_in_business_suit_levitating=levitate man_in_manual_wheelchair_facing_right=man_in_manual_wheelchair_right man_in_motorized_wheelchair_facing_right=man_in_motorized_wheelchair_right man_kneeling_facing_right=man_kneeling_right man_red_hair=man_red_haired man_running_facing_right=man_running_right man_walking_facing_right=man_walking_right man_with_chinese_cap=person_with_skullcap man_with_gua_pi_mao=person_with_skullcap man_with_turban=person_wearing_turban man_with_white_cane_facing_right=man_with_white_cane_right mantlepiece_clock=clock map=world_map map_of_japan=japan_map mc=flag_mc md=flag_md me=flag_me medal=sports_medal mens_room=mens mf=flag_mf mg=flag_mg mh=flag_mh microphone2=studio_microphone mk=flag_mk ml=flag_ml mm=burma mn=flag_mn mo=flag_mo money_bag=moneybag money_mouth=money_mouth_face mother_christmas=mrs_claus motor_boat=motorboat motorbike=motor_scooter mouse=mouse_face mouse2=mouse mouse_three_button=computer_mouse mp=flag_mp mq=flag_mq mr=flag_mr ms=flag_ms mt=flag_mt mu=flag_mu muted_speaker=mute mv=flag_mv mw=flag_mw mx=flag_mx my=flag_my mz=flag_mz na=flag_na nc=flag_nc ne=flag_ne new_moon_face=new_moon_with_face newspaper2=rolled_up_newspaper nf=flag_nf ni=flag_ni nine_oclock=clock9 nine_thirty=clock930 nl=flag_nl no=flag_no np=flag_np nr=flag_nr nu=flag_nu nz=flag_nz o=hollow_red_circle o2=o oil=oil_drum ok_woman=all_good old_man=older_man old_woman=older_woman older_person=older_adult om=flag_om om_symbol=om on_arrow=on oncoming_fist=punch one_oclock=clock1 one_thirty=clock130 pa=flag_pa paella=shallow_pan_of_food palm_down_hand=palm_down palm_up_hand=palm_up park=national_park pause_button=pause pe=flag_pe pea_pod=pea pen_ballpoint=pen pen_fountain=fountain_pen pencil=memo pencil2=pencil person=adult person_bald=bald person_beard=person_bearded person_curly_hair=curly_haired person_doing_cartwheel=cartwheeling person_in_manual_wheelchair_facing_right=person_in_manual_wheelchair_right person_in_motorized_wheelchair_facing_right=person_in_motorized_wheelchair_right person_kneeling_facing_right=person_kneeling_right person_red_hair=red_haired person_running_facing_right=person_running_right person_walking_facing_right=person_walking_right person_white_hair=white_haired person_with_ball=person_bouncing_ball person_with_blond_hair=blond_haired person_with_pouting_face=person_pouting person_with_white_cane_facing_right=person_with_white_cane_right pf=flag_pf pg=flag_pg ph=flag_ph pig=pig_face pig2=pig pile_of_poo=poop pk=flag_pk pl=flag_pl pm=flag_pm pn=flag_pn point_up=point_up_2 point_up_2=point_up poo=poop pr=flag_pr prohibited=no_entry_sign projector=film_projector ps=flag_ps pt=flag_pt pudding=custard pw=flag_pw py=flag_py qa=flag_qa question_mark=question rabbit=rabbit_face rabbit2=rabbit race_car=racing_car racing_motorcycle=motorcycle radioactive_sign=radioactive railroad_track=railway_track raised_fist=fist raised_hand_with_part_between_middle_and_ring_fingers=vulcan raising_hand=person_raising_hand raising_hands=raised_hands re=flag_re record_button=record red_haired=red_hair reversed_hand_with_middle_finger_extended=middle_finger right_arrow=arrow_right right_fist=right_facing_fist ro=flag_ro rolling_on_the_floor_laughing=rofl rs=flag_rs ru=flag_ru runner=person_running running_shoe=athletic_shoe rw=flag_rw sa=ja_service_charge santa_claus=santa satellite=satellite_antenna satellite_orbital=satellite saudi=flag_sa saudiarabia=flag_sa sb=flag_sb sc=flag_sc scorpio=scorpius sd=flag_sd se=flag_se second_place=2nd seven_oclock=clock7 seven_thirty=clock730 sg=flag_sg sh=flag_sh shaking_hands=handshake shelled_peanut=peanuts shopping_trolley=shopping_cart si=flag_si sick=nauseated six_oclock=clock6 six_thirty=clock630 sj=flag_sj sk=flag_sk skeleton=skull skis=ski skull_crossbones=skull_and_crossbones sl=flag_sl sleuth_or_spy=detective slight_frown=slightly_frowning_face slight_smile=slightly_smiling_face sm=flag_sm sn=flag_sn sneeze=sneezing snow_capped_mountain=mountain_snow so=flag_so soccer_ball=soccer soon_arrow=soon spade_suit=spades speaking_head_in_silhouette=speaking_head speech_left=left_speech_bubble spiral_calendar_pad=calendar_spiral spiral_note_pad=notepad_spiral spiral_shell=shell spy=detective squeeze_bottle=lotion_bottle sr=flag_sr ss=flag_ss st=flag_st stop_button=stop stuffed_pita=stuffed_flatbread sunglasses=smiling_face_with_sunglasses sunny=sun sunset=city_sunrise sv=el_salvador sx=flag_sx sy=flag_sy sz=eswatini t_rex=t-rex t_shirt=shirt ta=flag_ta table_tennis=ping_pong tc=flag_tc td=chad television=tv ten_oclock=clock10 ten_thirty=clock1030 tf=flag_tf tg=flag_tg th=flag_th thermometer_face=face_with_thermometer third_place=3rd three_button_mouse=computer_mouse three_oclock=clock3 three_thirty=clock330 thumbdown=-1 thumbs_down=-1 thumbs_up=+1 thumbup=+1 thunder_cloud_rain=stormy tiger=tiger_face tiger2=tiger timer=timer_clock tj=flag_tj tk=flag_tk tl=flag_tl tn=flag_tn to=flag_to tools=hammer_and_wrench top_arrow=top tr=flag_tr track_next=next_track track_previous=previous_track train=tram_car train2=train tt=flag_tt tw=flag_tw twelve_oclock=clock12 twelve_thirty=clock1230 two_oclock=clock2 two_thirty=clock230 tz=flag_tz u5272=ja_discount u5408=ja_passing_grade u55b6=ja_open_for_business u6307=ja_reserved u6708=ja_monthly_amount u6709=ja_not_free_of_carge u6e80=ja_no_vacancy u7121=ja_free_of_charge u7533=ja_application u7981=ja_prohibited u7a7a=ja_vacancy ua=flag_ua ug=flag_ug um=flag_um umbrella=umbrella_with_rain umbrella2=umbrella up=up2 up_arrow=arrow_up up_down_arrow=arrow_up_down up_left_arrow=arrow_upper_left upside_down=upside_down_face urn=funeral_urn us=flag_us uy=flag_uy uz=flag_uz va=flag_va vc=flag_vc ve=flag_ve vg=british_virgin_islands vi=flag_vi victory_hand=v vn=flag_vn vu=flag_vu vulcan_salute=vulcan waving_black_flag=black_flag waving_white_flag=white_flag wf=flag_wf whale=spouting_whale whale2=whale white_haired=white_hair white_sun_behind_cloud=cloudy white_sun_behind_cloud_with_rain=sun_and_rain white_sun_cloud=cloudy white_sun_rain_cloud=sun_and_rain white_sun_small_cloud=sun_behind_small_cloud white_sun_with_small_cloud=sun_behind_small_cloud wilted_rose=wilted_flower wind_face=wind_blowing_face woman_beard=woman_bearded woman_getting_face_massage=woman_getting_massage woman_in_manual_wheelchair_facing_right=woman_in_manual_wheelchair_right woman_in_motorized_wheelchair_facing_right=woman_in_motorized_wheelchair_right woman_kneeling_facing_right=woman_kneeling_right woman_running_facing_right=woman_running_right woman_walking_facing_right=woman_walking_right woman_with_white_cane_facing_right=woman_with_white_cane_right womans_boot=boot womans_sandal=sandal womens_room=womens worship_symbol=place_of_worship wrapped_gift=gift ws=flag_ws x_ray=x-ray xk=flag_xk ye=flag_ye yen_banknote=yen yt=flag_yt za=flag_za zm=flag_zm zw=flag_zw'

let emojiNames = null

async function loadEmoji() {
  const [data, codes] = await Promise.all(['data', 'shortcodes/emojibase'].map(async file => (await fetch(`./emojibase/en/${file}.json`)).json()))
  const names = new Map()

  for (const { emoji, hexcode } of data) {
    for (const name of [codes[hexcode] ?? []].flat()) {
      names.set(name, emoji)
    }
  }

  const extra = ALIASES.split(' ').map(pair => pair.split('=')).map(([name, target]) => [name, names.get(target)])

  emojiNames = new Map([...names, ...extra.filter(([, emoji]) => emoji)])
}

function findEmoji(query, used) {
  const flag = (name, emoji) => name.length === 2 && /^\p{RI}/u.test(emoji) // :so: is Somalia; nobody typing ":so" means it
  const rank = (name, emoji) => (flag(name, emoji) ? 2.5 : name === query ? 0 : name.startsWith(query) ? 1 : name.includes(`_${query}`) ? 2 : 3)
  const seen = new Set()

  return [...emojiNames]
    .filter(([name]) => name.startsWith(query) || name.includes(`_${query}`))
    .map(([name, emoji]) => ({ emoji, name, rank: rank(name, emoji) }))
    .sort((a, b) => a.rank - b.rank || (used[b.emoji] ?? 0) - (used[a.emoji] ?? 0) || a.name.length - b.name.length || a.name.localeCompare(b.name))
    .filter(row => !seen.has(row.emoji) && seen.add(row.emoji))
    .slice(0, 8)
}

// The message box, plus any plugin text field that opts in with a data-emoji-shortcodes attribute.
const EMOJI_FIELD = "[data-slot='composer-rich-input'], textarea[data-emoji-shortcodes]"

/** The text field in use, the text before its caret, and a way to select the last `count` characters. */
function emojiField() {
  const field = document.activeElement?.closest?.(EMOJI_FIELD)

  if (field instanceof HTMLTextAreaElement) {
    const end = field.selectionStart

    return end === field.selectionEnd ? { before: field.value.slice(0, end), field, select: count => field.setSelectionRange(end - count, end) } : null
  }

  const selection = window.getSelection()
  const node = selection?.anchorNode

  if (!field || !selection.isCollapsed || node?.nodeType !== Node.TEXT_NODE || !field.contains(node)) {
    return null
  }

  const end = selection.anchorOffset

  return { before: node.data.slice(0, end), field, select: count => selection.setBaseAndExtent(node, end - count, node, end) }
}

// A colon inside a word, a link, a clock time or `code` is left alone.
const inCode = text => (text.slice(text.lastIndexOf('\n') + 1).split('`').length - 1) % 2 === 1
const OPEN_NAME = /(?:^|[\s\uFFFC(])(:([a-z0-9_+-]{2,}))$/i
const CLOSED_NAME = /(?:^|[^\w:/])(:([a-z0-9_+-]+):)$/i

function install(ctx) {
  const style = document.createElement('style')
  style.textContent = CSS
  document.head.appendChild(style)
  ctx.onDispose(() => style.remove())

  const list = document.createElement('div')
  list.className = 'emoji-shortcodes-list'
  list.setAttribute('role', 'listbox')
  list.setAttribute('aria-label', 'Emoji')
  list.hidden = true
  document.body.appendChild(list)
  ctx.onDispose(() => list.remove())
  loadEmoji().catch(error => console.warn(`[${ID}] emoji names could not be loaded`, error))

  let rows = []
  let active = 0
  let token = ''
  let dismissed = ''

  const close = () => {
    rows = []
    token = ''
    list.hidden = true
  }

  // Often-used emoji are suggested first. The counts stay in this plugin's own storage.
  const used = () => ctx.storage.get('used', {})
  const bump = emoji => ctx.storage.set('used', { ...used(), [emoji]: (used()[emoji] ?? 0) + 1 })

  // insertText goes through the field's own input path, so Hermes sees ordinary typing and Ctrl+Z works.
  const insert = (at, count, text) => {
    at.select(count)
    document.execCommand('insertText', false, text)
  }

  const pick = index => {
    const at = emojiField()
    const row = rows[index]

    if (at && row && at.before.endsWith(token)) {
      const count = token.length

      bump(row.emoji)
      close()
      insert(at, count, `${row.emoji} `)
    }

    close()
  }

  const paint = field => {
    const box = (field.closest("[data-slot='composer-surface']") ?? field).getBoundingClientRect()

    list.replaceChildren(
      ...rows.map((row, index) => {
        const item = document.createElement('div')
        item.setAttribute('role', 'option')
        item.setAttribute('aria-selected', String(index === active))
        item.append(Object.assign(document.createElement('span'), { textContent: row.emoji }), `:${row.name}:`)
        item.addEventListener('mousedown', event => {
          event.preventDefault() // keeps the caret in the message
          pick(index)
        })

        return item
      })
    )
    list.hidden = false
    const height = list.offsetHeight
    list.style.left = `${box.left}px`
    list.style.top = `${box.top - height - 8 > 40 ? box.top - height - 8 : box.bottom + 8}px`
  }

  const refresh = () => {
    const at = emojiNames && emojiField()
    const found = at && !inCode(at.before) ? OPEN_NAME.exec(at.before) : null

    if (!found) {
      dismissed = ''
      close()
    } else if (found[1] !== token && found[1] !== dismissed) {
      rows = findEmoji(found[2].toLowerCase(), used())
      active = 0
      token = found[1]
      rows.length ? paint(at.field) : close()
    }
  }

  ctx.addEventListener(document, 'input', event => {
    const at = event.data === ':' && !event.isComposing && emojiNames ? emojiField() : null
    const found = at && !inCode(at.before) ? CLOSED_NAME.exec(at.before) : null
    const emoji = found && emojiNames.get(found[2].toLowerCase())

    if (emoji) {
      bump(emoji)
      close()
      insert(at, found[1].length, emoji)
    } else {
      refresh()
    }
  })
  ctx.addEventListener(document, 'selectionchange', refresh)
  ctx.addEventListener(document, 'focusout', close)
  ctx.addEventListener(window, 'keydown', event => {
    if (!rows.length || event.isComposing || event.ctrlKey || event.metaKey || event.altKey || (event.shiftKey && event.key === 'Enter')) {
      return
    }

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      active = (active + (event.key === 'ArrowDown' ? 1 : rows.length - 1)) % rows.length
      list.childNodes.forEach((item, index) => item.setAttribute('aria-selected', String(index === active)))
    } else if (event.key === 'Enter' || event.key === 'Tab') {
      pick(active)
    } else if (event.key === 'Escape') {
      dismissed = token
      close()
    } else {
      return
    }

    // The popup took this key: it must not also send the message, move the caret or stop a running reply.
    event.preventDefault()
    event.stopImmediatePropagation()
  }, true)
}

export default {
  id: ID,
  name: 'Emoji Shortcodes',
  version: VERSION,
  description: 'Type :skull: and get the emoji, with a suggestion list as you type.',
  register: install
}
