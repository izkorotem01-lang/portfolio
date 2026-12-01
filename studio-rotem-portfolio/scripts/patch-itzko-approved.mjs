/**
 * Apply only the Rotem/Itzko-approved Sanity edits.
 * Requires SANITY_TOKEN (write). Do not run until a full dataset
 * backup has been verified on the box.
 *
 *   SANITY_TOKEN=... node studio-rotem-portfolio/scripts/patch-itzko-approved.mjs
 *
 * This script does not deploy, merge, or publish the site.
 */
import {createClient} from '@sanity/client'
import {createReadStream} from 'node:fs'
import {fileURLToPath} from 'node:url'
import path from 'node:path'

const client = createClient({
  projectId: 'v9h3c4gc',
  dataset: 'production',
  apiVersion: '2026-02-01',
  useCdn: false,
  token: process.env.SANITY_TOKEN,
})

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const FOUNDER_PHOTOS = {
  rotem: path.join(ROOT, 'src/assets/founders/rotem-studio.webp'),
  shaked: path.join(ROOT, 'src/assets/founders/shaked-studio.webp'),
  pelle: path.join(ROOT, 'src/assets/founders/pelle-studio.webp'),
}

const SHAKED_PROOF_ID = '5e296c36-0e9f-4229-8ab8-4b6a8fb16dd7'
const SHAKED_HIDDEN_STAT_KEY = '749e9505eec0'
const SHAKED_REVIEW_ID = 'e9eaa381-4327-4daa-b43a-963b17ef0569'
const PALER_VIDEO_ID = 'portfolioVideo-mCHEQRTjPRg'
const RIZZ_PAGE_ID = 'rizzPage'

const log = (label, from, to) => {
  console.log(`\n[${label}]`)
  console.log('  old:', JSON.stringify(from, null, 2))
  console.log('  new:', JSON.stringify(to, null, 2))
}

async function uploadPortrait(filePath, filename) {
  const asset = await client.assets.upload('image', createReadStream(filePath), {
    filename,
    contentType: 'image/webp',
  })
  return {
    _type: 'image',
    asset: {_type: 'reference', _ref: asset._id},
  }
}

async function main() {
  if (!process.env.SANITY_TOKEN) {
    throw new Error(
      'Missing SANITY_TOKEN. A full backup is already on the box; this script will not run without a write token.',
    )
  }

  const proof = await client.fetch(`*[_id == $id][0]{ statistics }`, {id: SHAKED_PROOF_ID})
  if (!proof) throw new Error(`Missing proof card ${SHAKED_PROOF_ID}`)
  const nextStats = (proof.statistics || []).filter((s) => s._key !== SHAKED_HIDDEN_STAT_KEY)
  log('Shaked proof stats', proof.statistics, nextStats)
  await client.patch(SHAKED_PROOF_ID).set({statistics: nextStats}).commit()

  const review = await client.fetch(`*[_id == $id][0]{ text }`, {id: SHAKED_REVIEW_ID})
  if (!review) throw new Error(`Missing review ${SHAKED_REVIEW_ID}`)
  const nextText = {
    ...review.text,
    en: (review.text?.en || '').replace(/\bItzko\b/g, 'izko'),
  }
  log('Shaked review text (Itzko → izko)', review.text, nextText)
  await client.patch(SHAKED_REVIEW_ID).set({text: nextText}).commit()

  const page = await client.fetch(
    `*[_id == $id][0]{ _id, founders }`,
    {id: RIZZ_PAGE_ID},
  )
  if (!page?.founders?.cards) throw new Error('Missing rizzPage.founders.cards')

  const cards = page.founders.cards
  const pelleIndex = cards.findIndex((c) => (c.name?.en || '').includes('Pelle'))
  if (pelleIndex < 0) throw new Error('Pelle founder card not found')
  log('Pelle coming-soon badge', cards[pelleIndex].badge, null)
  await client.patch(RIZZ_PAGE_ID).unset([`founders.cards[${pelleIndex}].badge`]).commit()

  const paler = await client.fetch(`*[_id == $id][0]{ title }`, {id: PALER_VIDEO_ID})
  if (!paler) throw new Error(`Missing portfolio video ${PALER_VIDEO_ID}`)
  const nextTitle = {...paler.title, en: 'paler jewelry'}
  log('Paler jewelry title.en', paler.title, nextTitle)
  await client.patch(PALER_VIDEO_ID).set({title: nextTitle}).commit()

  const uploaded = {
    rotem: await uploadPortrait(FOUNDER_PHOTOS.rotem, 'rotem-izkovich-studio.webp'),
    shaked: await uploadPortrait(FOUNDER_PHOTOS.shaked, 'shaked-siroa-studio.webp'),
    pelle: await uploadPortrait(FOUNDER_PHOTOS.pelle, 'pelle-bino-studio.webp'),
  }

  const photoIndex = {
    Rotem: 'rotem',
    Shaked: 'shaked',
    Pelle: 'pelle',
  }
  const nextCards = cards.map((card) => {
    const key = Object.keys(photoIndex).find((n) => (card.name?.en || '').includes(n))
    if (!key) return card
    const image = uploaded[photoIndex[key]]
    log(`Founder photo (${card.name?.en})`, {image: card.image, backImage: card.backImage}, {image, backImage: image})
    return {...card, image, backImage: image}
  })
  await client.patch(RIZZ_PAGE_ID).set({'founders.cards': nextCards}).commit()

  console.log('\nAll approved Sanity edits committed. No deploy was triggered.')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
