// =====================================================================
//  SONS — arquivos de áudio usados pelo jogo (todos CC0, ver CREDITOS.md)
//
//  music:    trilhas em loop, escolhidas por cena (campo "music")
//  sfx:      efeitos curtos, escolhidos por fala (campo "sfx")
//  ambience: sons de fundo em loop (campo "ambient" da cena)
//  Nomes que não estão aqui usam os sons sintetizados do audio.js.
// =====================================================================

const SOUND_FILES = {
  music: {
    manha:     { file: "audio/m_manha.mp3",     label: "Manhã · a vila fora da muralha" },
    muralha:   { file: "audio/m_muralha.mp3",   label: "Muralha · a fila e os soldados" },
    cidade:    { file: "audio/m_cidade.mp3",    label: "Cidade · o encanto de Neo-América" },
    lembranca: { file: "audio/m_lembranca.mp3", label: "Piano · conversas e descobertas" },
    tarde:     { file: "audio/m_tarde.mp3",     label: "Tarde · a volta pelos campos" },
    noite:     { file: "audio/m_noite.mp3",     label: "Noite · o telhado e o caderno" },
    esperanca: { file: "audio/m_esperanca.mp3", label: "Esperança · a última página e o fim" },
  },
  sfx: {
    pagina:   { file: "audio/s_pagina.mp3",   label: "Página do caderno" },
    lapis:    { file: "audio/s_lapis.mp3",    label: "Lápis desenhando" },
    maca:     { file: "audio/s_maca.mp3",     label: "Mordida na maçã" },
    bipe:     { file: "audio/s_bipe.mp3",     label: "Bipe da pulseira" },
    criancas: { file: "audio/s_criancas.mp3", label: "Crianças brincando" },
    metal:    { file: "audio/s_metal.mp3",    label: "Metal (contêiner)" },
    luzes:    { file: "audio/s_luzes.mp3",    label: "Luzes acendendo" },
    trovao:   { file: "audio/s_trovao.mp3",   label: "Trovão distante" },
  },
  ambience: {
    vento:    { file: "audio/a_vento.mp3",    volume: 0.7,  label: "Vento na vila" },
    fogueira: { file: "audio/a_fogueira.mp3", volume: 0.5,  label: "Fogueiras e vento", },
    cidade:   { file: "audio/a_cidade.mp3",   volume: 0.6,  label: "Movimento da cidade" },
    chuva:    { file: "audio/a_chuva.mp3",    volume: 0.45, label: "Chuva fina" },
    grilos:   { file: "audio/a_grilos.mp3",   volume: 0.6,  label: "Noite com grilos" },
  },
};
