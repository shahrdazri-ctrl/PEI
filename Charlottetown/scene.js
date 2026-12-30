import * as T from 'three'
const $=id=>document.getElementById(id), pi=Math.PI, tau=pi*2, v=(...p)=>new T.Vector3(...p)
let seed=2612
const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296), range=(a,b)=>a+r()*(b-a),pick=a=>a[Math.floor(r()*a.length)]
// Graphics only
import { createRoadGrade } from './src/roadGrade.js'
import fitzroyProfile from './assets/fitzroy-grade.json'
import { indexLightCells } from './src/lightCells.js'
import { signCanvas } from './src/signCanvas.js'
import { inspectSurface, rankFrames } from './src/inspect.js'
import { readReference } from './src/references.js'
import { indexSources, matchingSources, showSources } from './src/sourceDirectory.js'
import observationData from './assets/observations.json'
import maple from './assets/maple.jpg'
import asphalt from './assets/asphalt_04.jpg'
import grass from './assets/grass_ground.jpg'
import tiles from './assets/grey_roof_01.jpg'
import bricks from './assets/brick_wall_001.jpg'
import cement from './assets/brushed_concrete.jpg'
import lot from './assets/asphalt_02.jpg'
import angles from './assets/local-light.webp'
import probeSpecs from './assets/reflections.json'
import occlusion from './assets/contact.webp'
import occlusionBounds from './assets/bounds.json'
import stations from './cameras.json'
import comparisonHeights from './assets/comparison-heights.json'
import presets from './places.json'
import distress from './assets/pavement.webp'
// The street modules share one set of coordinates, materials and controls.
// The Node baker uses the same geometry section without mounting a renderer.
export async function buildDistrict({scene, camera, renderer, light, progress, sun, hemi, sunVector, soft}) {
const terrain=createRoadGrade(fitzroyProfile)
let dirty=true
await progress('Preparing surfaces', .12)

// INCLUDE engine
// INCLUDE surfaces
// INCLUDE textures
// INCLUDE yardShader
// INCLUDE cedar
// INCLUDE sky
// INCLUDE environment
// INCLUDE shading
// Geometry begins
seed=2016791037
// INCLUDE geometry
// INCLUDE batches
// INCLUDE navGrid
await progress('Building Maloney Drive', 0.18)
// INCLUDE maloney
// INCLUDE theYard
// INCLUDE canopy
// INCLUDE streetscape
// INCLUDE roads
// INCLUDE industrial
// INCLUDE cycles
// INCLUDE retail
// INCLUDE shopDetails
// INCLUDE restaurantKit
// INCLUDE houseKit
// INCLUDE banks
await progress('Placing Queen and Eden streets', 0.28)
// INCLUDE queen
// INCLUDE north
// INCLUDE eden
// INCLUDE edenEast
// INCLUDE edenCourt
// INCLUDE midtown
// INCLUDE ladners
// INCLUDE dqueen
await progress('Building University Avenue', 0.39)
// INCLUDE university
// INCLUDE jacks
// INCLUDE bankCorner
await progress('Placing homes along Gerald Street', 0.46)
// INCLUDE gerald
// INCLUDE young
// INCLUDE upperPrince
// INCLUDE geraldEast
// INCLUDE walthen
// INCLUDE hillcrest
// INCLUDE curvingRoad
const euston=group(-445.95,0,544.9,-1.253)
await progress('Building Hillsborough and Euston', 0.54)
// INCLUDE upperHill
// INCLUDE eustonJunction
// INCLUDE eustonFlats
// INCLUDE upperHillCourt
// INCLUDE hillsboroughYards
// INCLUDE eustonRed
// INCLUDE eustonGreen
// INCLUDE eustonIndigo
// INCLUDE eustonSlate
// INCLUDE eustonOxblood
// INCLUDE eustonWreath
// INCLUDE orlebarRoad
// INCLUDE orlebarSigns
// INCLUDE orlebarLot
// INCLUDE euston220Lot
// INCLUDE euston225Gate
// INCLUDE euston233
// INCLUDE euston233Lawn
// INCLUDE orlebarGreen
// INCLUDE hillsboroughCream
// INCLUDE hillsboroughBlue
// INCLUDE hillsboroughPair
// INCLUDE hillsboroughSouth
// INCLUDE hillsboroughCharcoal
// INCLUDE hillsboroughVeranda
// INCLUDE hillsboroughLodge
// INCLUDE hillsboroughWhite
// INCLUDE hillsboroughVilla
// INCLUDE hillsboroughSlope
// INCLUDE fitzroy
// INCLUDE fitzroySigns
// INCLUDE fitzroyWhiteBay
// INCLUDE fitzroyBlue
// INCLUDE fitzroyRoseDoor
// INCLUDE fitzroyRed
// INCLUDE fitzroyChimney
// INCLUDE fitzroyGrey
// INCLUDE fitzroyRamp
// INCLUDE fitzroy203
// INCLUDE fitzroyTaxi
// INCLUDE fitzroyCottages
// INCLUDE fitzroyTrailer
// INCLUDE fitzroyPair
// INCLUDE fitzroyDormer
// INCLUDE fitzroyLace
// INCLUDE hillsboroughGarage
// INCLUDE hillsborough181
// INCLUDE hillsboroughSlate
// INCLUDE oleKingThree
// INCLUDE oleKingYard
// INCLUDE oleKingRoad
// INCLUDE oleKingCorner
// INCLUDE oleKingPark
// INCLUDE hillsboroughOchre
// INCLUDE hillsboroughOchreYard
// INCLUDE oleKingChapel
// INCLUDE oleKingChapelSteps
// INCLUDE oleKingChapelLot
// INCLUDE oleKingPath
// INCLUDE oleKingSplit
// INCLUDE oleKingSplitPorch
// INCLUDE oleKingSplitBeds
// INCLUDE oleKingRecycling
// INCLUDE oleKingDormers
// INCLUDE oleKingDormerEntry
// INCLUDE oleKingBlue
// INCLUDE oleKingBargeboards
// INCLUDE oleKingBlueEntry
// INCLUDE oleKingCottageGardens
// INCLUDE oleKingChairs
// INCLUDE oleKingMeter
// INCLUDE oleKingWhite
// INCLUDE oleKingWhiteEntry
// INCLUDE oleKingMansard
// INCLUDE oleKingBalcony
// INCLUDE oleKingYardsEast
// INCLUDE oleKingPole
// INCLUDE oleKingStump
const weymouth=group(153.799,0,0,pi*.5,euston)
// INCLUDE oleKingYellow
// INCLUDE oleKingArch
// INCLUDE oleKingTree
// INCLUDE oleKingBench
// INCLUDE weymouthYellow
// INCLUDE weymouthCanopy
// INCLUDE weymouthSteps
// INCLUDE weymouthLane
// INCLUDE oleKingStop
// INCLUDE oleKingCrossing
// INCLUDE weymouthRoad
// INCLUDE weymouthSpan
// INCLUDE weymouthBoard
// INCLUDE weymouthCamper
// INCLUDE weymouth168
// INCLUDE weymouthTurret
// INCLUDE weymouth168Entry
// INCLUDE weymouth168Yard
// INCLUDE weymouth172
// INCLUDE weymouth172Porch
// INCLUDE weymouth172Flowers
// INCLUDE weymouth172Tree
// INCLUDE weymouth178
// INCLUDE weymouth178Porch
// INCLUDE weymouth178Yard
// INCLUDE weymouthIronclad
// INCLUDE weymouthFitzroy
// INCLUDE weymouthDairy
// INCLUDE weymouthCrosswalks
// INCLUDE weymouthStop
// INCLUDE fitzroyLoading
// INCLUDE weymouthCables
// INCLUDE weymouthBedford
// INCLUDE weymouthBedfordDoor
// INCLUDE weymouthBedfordSign
// INCLUDE weymouthBedfordSteps
// INCLUDE weymouthBedfordYard
// INCLUDE weymouthEV
// INCLUDE fitzroy190
// INCLUDE fitzroyTreeHouse
// INCLUDE fitzroyEastRoad
// INCLUDE adlGlass
// INCLUDE adlBands
// INCLUDE adlWindows
// INCLUDE adlYard
// INCLUDE adlApron
// INCLUDE adlWestStone
// INCLUDE adlWestWing
// INCLUDE adlMail
// INCLUDE adlWestParking
// INCLUDE fitzroyBlueRow
// INCLUDE fitzroyRedDoors
// INCLUDE fitzroyShutters
// INCLUDE fitzroyCourt
// INCLUDE fitzroyCottage
// INCLUDE fitzroyYardGable
// INCLUDE fitzroyCourtTrees
// INCLUDE fitzroyShop
// INCLUDE fitzroyShopGable
// INCLUDE fitzroyNarrow
// INCLUDE fitzroyOctagon
// INCLUDE fitzroyCorner
// INCLUDE fitzroyOffRoad
// INCLUDE fitzroyCross
// INCLUDE fitzroyCopper
// INCLUDE fitzroySedan
// INCLUDE hashemSidewalk
// INCLUDE fitzroyJunction
// INCLUDE campusRoad
// INCLUDE kentCampus
// INCLUDE kentEast
// INCLUDE edward
// INCLUDE edwardStop
// INCLUDE edwardWorks
// INCLUDE edwardSpoil
// INCLUDE edwardWorkPoles
// INCLUDE ghizGate
// INCLUDE ghizArch
// INCLUDE ghizSigns
// INCLUDE ghizGarden
// INCLUDE ghizGrove
// INCLUDE edwardCedar
// INCLUDE edwardCedarRoof
// INCLUDE edwardCedarSash
// INCLUDE edwardCedarDoors
// INCLUDE edwardCedarSteps
// INCLUDE edwardCedarPlant
// INCLUDE edwardCedarGarden
// INCLUDE edwardCedarConcrete
// INCLUDE edwardCedarDrive
// INCLUDE kentLattice
// INCLUDE edwardBlue
// INCLUDE edwardBlueRoof
// INCLUDE edwardBlueSash
// INCLUDE edwardBlueEntry
// INCLUDE edwardBluePlant
// INCLUDE kentBlueDeck
// INCLUDE kentBlueStair
// INCLUDE kentBlueTrailer
// INCLUDE edward50Lane
// INCLUDE edwardBlueGarden
// INCLUDE kentBlueGravel
// INCLUDE edward50
// INCLUDE edward50Roof
// INCLUDE edward50Door
// INCLUDE edward50Utility
// INCLUDE edward50Stair
// INCLUDE edward50Lawn
// INCLUDE edward52
// INCLUDE edward52Roof
// INCLUDE edward52Sash
// INCLUDE edward52Porch
// INCLUDE edward52Side
// INCLUDE edward52Drive
// INCLUDE edward52Garden
// INCLUDE edward52Parking
// INCLUDE edwardCars
// INCLUDE edwardPickup
// INCLUDE edwardNorth
// INCLUDE kentLoading
// INCLUDE kentWestRoad
// INCLUDE kentParking
// INCLUDE kentCrossing
// INCLUDE kentLoop
// INCLUDE kentLoopSigns
// INCLUDE kentTransformers
// INCLUDE kentPoleRun
// INCLUDE kentShelter
// INCLUDE weymouthMail
// INCLUDE weymouthGutter
// INCLUDE kentBrick
// INCLUDE kentAtrium
// INCLUDE kentWalkDoor
// INCLUDE kentArch
// INCLUDE kentGround
// INCLUDE kentLife
// INCLUDE kentPresident
// INCLUDE kentVice
// INCLUDE kentSideDoor
// INCLUDE kent277
// INCLUDE kentWellness
// INCLUDE kentWhite
// INCLUDE kentRamp
// INCLUDE kentRampWalk
// INCLUDE weymouth158
// INCLUDE weymouth158Porch
// INCLUDE weymouth158Stair
// INCLUDE weymouth158Drive
// INCLUDE weymouth164
// INCLUDE weymouth164Entry
// INCLUDE weymouth166
// INCLUDE weymouth164Drive
// INCLUDE kentOfficeWalk
// INCLUDE kentGarage
// INCLUDE kentApron
// INCLUDE kentOfficeGardens
// INCLUDE cumberland151
// INCLUDE cumberland151Steps
// INCLUDE cumberland161
// INCLUDE cumberlandShed
// INCLUDE cumberlandCourt
// INCLUDE cumberland151Yard
// INCLUDE cumberlandCollection
// INCLUDE montgomeryHall
// INCLUDE montgomeryStair
// INCLUDE montgomeryDrive
// INCLUDE cumberland154
// INCLUDE cumberland154Door
// INCLUDE cumberland154Balconies
// INCLUDE cumberland154Lawn
// INCLUDE montgomeryDoors
// INCLUDE kentAdult
// INCLUDE kentAdultEnd
// INCLUDE kentAdultEntry
// INCLUDE kentAdultDeck
// INCLUDE kentAdultPost
// INCLUDE kent317
// INCLUDE kent317Door
// INCLUDE kent317Dock
// INCLUDE kentOverhead
// INCLUDE kentScienceEast
// INCLUDE kentHopper
// INCLUDE kentService
// INCLUDE kentBins
// INCLUDE kentResidence
// INCLUDE kentResidenceWalk
// INCLUDE kentResidencePlant
// INCLUDE kentResidenceDoor
// INCLUDE kentWorkTruck
// INCLUDE kentCurb
// INCLUDE kentCold
// INCLUDE montgomeryLawn
// INCLUDE kentScience
// INCLUDE kentEntrance
// INCLUDE kentGarden
// INCLUDE kentCourt
// INCLUDE kentWalk
// INCLUDE kentBanners
// INCLUDE kentMallLights
// INCLUDE kentServiceLane
// INCLUDE kentMallSeats
// INCLUDE kentReturn
// INCLUDE kentScreens
// INCLUDE kentServiceWalk
// INCLUDE kentGarageWing
// INCLUDE kentCharging
// INCLUDE kentFlatbed
// INCLUDE kentLoadingApron
// INCLUDE kentChargeLot
// INCLUDE kentLearningCourt
// INCLUDE kentEarlyLearning
// INCLUDE kentLearningWalk
// INCLUDE grafton
// INCLUDE graftonExit
// INCLUDE graftonCrossing
// INCLUDE graftonSigns
// INCLUDE graftonHall
// INCLUDE graftonSteps
// INCLUDE graftonShelter
// INCLUDE graftonWest
// INCLUDE weymouthSouth
// INCLUDE graftonJunction
// INCLUDE graftonLights
// INCLUDE graftonPoles
// INCLUDE simmonsWing
// INCLUDE simmonsBay
// INCLUDE simmonsEast
// INCLUDE simmonsGrafton
// INCLUDE simmonsLawn
// INCLUDE simmonsLower
// INCLUDE simmonsBridge
// INCLUDE simmonsGlazing
// INCLUDE simmonsReturn
// INCLUDE simmonsStair
// INCLUDE simmonsExit
// INCLUDE simmonsRear
// INCLUDE simmonsRecess
// INCLUDE simmonsPatch
// INCLUDE simmonsCourtyard
// INCLUDE simmonsTerrace
// INCLUDE simmonsPale
// INCLUDE simmonsCourtEnd
// INCLUDE simmonsCourtWing
// INCLUDE simmonsCourtCorner
// INCLUDE simmonsCourtRoof
// INCLUDE simmonsShed
// INCLUDE simmonsHut
// INCLUDE simmonsBoards
// INCLUDE simmonsNotices
// INCLUDE simmonsSwing
// INCLUDE simmonsFabric
// INCLUDE simmonsBower
// INCLUDE simmonsDeck
// INCLUDE simmonsApproach
// INCLUDE simmonsHoop
// INCLUDE simmonsFork
// INCLUDE simmonsDotted
// INCLUDE simmonsPendant
// INCLUDE simmonsTub
// INCLUDE simmonsChalk
// INCLUDE simmonsCabin
// INCLUDE simmonsOpenings
// INCLUDE simmonsLean
// INCLUDE simmonsLoop
// INCLUDE simmonsVocationalBase
// INCLUDE simmonsVocationalSecond
// INCLUDE simmonsVocationalThird
// INCLUDE simmonsVocationalCooler
// INCLUDE simmonsVocationalLamp
// INCLUDE simmonsVocationalBank
// INCLUDE simmonsVocationalWest
// INCLUDE simmonsVocationalLights
// INCLUDE simmonsVocationalPier
// INCLUDE simmonsDirections
// INCLUDE simmonsMaples
// INCLUDE simmonsWest
// INCLUDE simmonsHall
// INCLUDE simmonsPediment
// INCLUDE simmonsPortal
// INCLUDE simmonsEntry
// INCLUDE simmonsGate
// INCLUDE simmonsFence
// INCLUDE simmonsWalk
// INCLUDE simmonsLamps
// INCLUDE simmonsSeats
// INCLUDE simmonsMarker
// INCLUDE simmonsBeds
// INCLUDE simmonsSpots
// INCLUDE simmonsTrees
// INCLUDE simmonsLines
// INCLUDE simmonsKent
// INCLUDE simmonsWell
// INCLUDE kentWheelSlots
// INCLUDE hashemApron
// INCLUDE hashemLoading
// INCLUDE hashemPlanter
// INCLUDE hashem
// INCLUDE shopAlloy
// INCLUDE shopCoachwork
// INCLUDE shopCanopy
// INCLUDE hashemSUV
// INCLUDE hashemWhite
// INCLUDE hashemBlueCar
// INCLUDE geraldLane
// INCLUDE orlebarGerald
// INCLUDE orlebarHillcrest
// INCLUDE orlebarGravel
// INCLUDE edenLane
await progress('Placing Summer and Pond streets', 0.64)
// INCLUDE summer
// INCLUDE summerOuter
// INCLUDE summerLinkEast
// INCLUDE summerCrossing
// INCLUDE summerSide
// INCLUDE summerBlue
// INCLUDE honeyPrince
// INCLUDE pondShops
// INCLUDE pond
// INCLUDE pondRise
// INCLUDE pondSchool
// INCLUDE pondFlats
// INCLUDE pondFlatsLot
// INCLUDE pondMailbox
// INCLUDE papajoes
// INCLUDE valueVillage
// INCLUDE hamilton
// INCLUDE summerFlats
// INCLUDE south
// INCLUDE gables
const routes=navigationRoute()
captureDistrict()
await progress('Setting up traffic and pedestrians', 0.74)
// INCLUDE motion
await progress('Setting trees and shadows', .82)
leaves();finish()
await progress('Opening the view on Maloney Drive', 0.94)
// INCLUDE explore
return { routes, jump, getPosition: () => ({ x, z, heading, pitch, fov }) }
}
