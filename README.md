# PlutarIcons React Native

Welcome to PlutarIcons for React Native — an extensive library of meticulously crafted icons designed to elevate the visual appeal of your web and mobile applications.

## Features

### Multiple Variants
Seven distinct variants ensure that you can select the perfect style to match your project's aesthetics.

### Unlimited Colors
Customize icon colors with ease, giving you the ability to maintain consistency with your brand's color palette.

### Expansive Library
Access a vast library of icons, ensuring you'll find the exact icon for every context.

## Installation

To install PlutarIcons, simply run the following command in your project directory:

```sh
npm install @plutar/react-native react-native-svg
```

Or if you prefer using Yarn:

```sh
yarn add @plutar/react-native react-native-svg
```

Note: `react-native-svg` is a peer dependency and must be installed.

## How to Use

Using PlutarIcons is straightforward. Here’s a quick example of how an icon component can be utilized:

```jsx
import { Home01Icon, Icon } from "@plutar/react-native";
import { View } from "react-native";

const App = () => {
  return (
    <View>
      {/* Usage with Specific Component */}
      <Home01Icon 
        size={24} 
        color="#FF0000" 
        variant="stroke"
      />

      {/* Usage with Generic Icon Component */}
      <Icon 
        icon="Home01Icon"
        size={24} 
        color="#00FF00" 
        variant="solid"
      />
    </View>
  );
};
export default App;
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `number` | `24` | The size (width and height) of the icon. |
| `color` | `string` | `"currentColor"` | The color of the icon. |
| `variant` | `"stroke" \| "duotone" \| "twotone" \| "bulk" \| "solid"` | `"stroke"` | The style variant of the icon. |
| `type` | `"rounded" \| "sharp"` | `"rounded"` | The corner style of the icon (if applicable). |

## License

This library is free to use.

## Available Icons

| Icon Name | Component Name | Description |
|---|---|---|
| abacus-icon | `AbacusIcon` | Abacus Icon |
| absolute-icon | `AbsoluteIcon` | Absolute Icon |
| acceleration-icon | `AccelerationIcon` | Acceleration Icon |
| access-icon | `AccessIcon` | Access Icon |
| accident-icon | `AccidentIcon` | Accident Icon |
| account-setting01-icon | `AccountSetting01Icon` | Account Setting01 Icon |
| account-setting02-icon | `AccountSetting02Icon` | Account Setting02 Icon |
| account-setting03-icon | `AccountSetting03Icon` | Account Setting03 Icon |
| acute-icon | `AcuteIcon` | Acute Icon |
| add-circle-half-dot-icon | `AddCircleHalfDotIcon` | Add Circle Half Dot Icon |
| add-circle-icon | `AddCircleIcon` | Add Circle Icon |
| add-square-icon | `AddSquareIcon` | Add Square Icon |
| add-team-icon | `AddTeamIcon` | Add Team Icon |
| add01-icon | `Add01Icon` | Add01 Icon |
| add02-icon | `Add02Icon` | Add02 Icon |
| address-book-icon | `AddressBookIcon` | Address Book Icon |
| adobe-after-effect-icon | `AdobeAfterEffectIcon` | Adobe After Effect Icon |
| adobe-illustrator-icon | `AdobeIllustratorIcon` | Adobe Illustrator Icon |
| adobe-indesign-icon | `AdobeIndesignIcon` | Adobe Indesign Icon |
| adobe-photoshop-icon | `AdobePhotoshopIcon` | Adobe Photoshop Icon |
| adobe-premier-icon | `AdobePremierIcon` | Adobe Premier Icon |
| adobe-xd-icon | `AdobeXdIcon` | Adobe Xd Icon |
| adventure-icon | `AdventureIcon` | Adventure Icon |
| advertisement-icon | `AdvertisementIcon` | Advertisement Icon |
| advertisiment-icon | `AdvertisimentIcon` | Advertisiment Icon |
| adzan-icon | `AdzanIcon` | Adzan Icon |
| affiliate-icon | `AffiliateIcon` | Affiliate Icon |
| agreement01-icon | `Agreement01Icon` | Agreement01 Icon |
| agreement02-icon | `Agreement02Icon` | Agreement02 Icon |
| agreement03-icon | `Agreement03Icon` | Agreement03 Icon |
| ai-book-icon | `AiBookIcon` | Ai Book Icon |
| ai-brain01-icon | `AiBrain01Icon` | Ai Brain01 Icon |
| ai-brain02-icon | `AiBrain02Icon` | Ai Brain02 Icon |
| ai-brain03-icon | `AiBrain03Icon` | Ai Brain03 Icon |
| ai-brain04-icon | `AiBrain04Icon` | Ai Brain04 Icon |
| ai-brain05-icon | `AiBrain05Icon` | Ai Brain05 Icon |
| ai-chat01-icon | `AiChat01Icon` | Ai Chat01 Icon |
| ai-chat02-icon | `AiChat02Icon` | Ai Chat02 Icon |
| ai-cloud01-icon | `AiCloud01Icon` | Ai Cloud01 Icon |
| ai-cloud02-icon | `AiCloud02Icon` | Ai Cloud02 Icon |
| ai-computer-icon | `AiComputerIcon` | Ai Computer Icon |
| ai-dna-icon | `AiDnaIcon` | Ai Dna Icon |
| ai-folder01-icon | `AiFolder01Icon` | Ai Folder01 Icon |
| ai-folder02-icon | `AiFolder02Icon` | Ai Folder02 Icon |
| ai-innovation01-icon | `AiInnovation01Icon` | Ai Innovation01 Icon |
| ai-innovation02-icon | `AiInnovation02Icon` | Ai Innovation02 Icon |
| ai-innovation03-icon | `AiInnovation03Icon` | Ai Innovation03 Icon |
| ai-laptop-icon | `AiLaptopIcon` | Ai Laptop Icon |
| ai-learning-icon | `AiLearningIcon` | Ai Learning Icon |
| ai-lock-icon | `AiLockIcon` | Ai Lock Icon |
| ai-mail-icon | `AiMailIcon` | Ai Mail Icon |
| ai-network-icon | `AiNetworkIcon` | Ai Network Icon |
| ai-phone01-icon | `AiPhone01Icon` | Ai Phone01 Icon |
| ai-phone02-icon | `AiPhone02Icon` | Ai Phone02 Icon |
| ai-search-icon | `AiSearchIcon` | Ai Search Icon |
| ai-security01-icon | `AiSecurity01Icon` | Ai Security01 Icon |
| ai-security02-icon | `AiSecurity02Icon` | Ai Security02 Icon |
| ai-smartwatch-icon | `AiSmartwatchIcon` | Ai Smartwatch Icon |
| ai-view-icon | `AiViewIcon` | Ai View Icon |
| aids-icon | `AidsIcon` | Aids Icon |
| airbnb-icon | `AirbnbIcon` | Airbnb Icon |
| aircraft-game-icon | `AircraftGameIcon` | Aircraft Game Icon |
| airdrop-icon | `AirdropIcon` | Airdrop Icon |
| airplane-landing01-icon | `AirplaneLanding01Icon` | Airplane Landing01 Icon |
| airplane-landing02-icon | `AirplaneLanding02Icon` | Airplane Landing02 Icon |
| airplane-mode-icon | `AirplaneModeIcon` | Airplane Mode Icon |
| airplane-mode-off-icon | `AirplaneModeOffIcon` | Airplane Mode Off Icon |
| airplane-take-off01-icon | `AirplaneTakeOff01Icon` | Airplane Take Off01 Icon |
| airplane-take-off02-icon | `AirplaneTakeOff02Icon` | Airplane Take Off02 Icon |
| airplane01-icon | `Airplane01Icon` | Airplane01 Icon |
| airplane02-icon | `Airplane02Icon` | Airplane02 Icon |
| airplay-line-icon | `AirplayLineIcon` | Airplay Line Icon |
| airpod01-icon | `Airpod01Icon` | Airpod01 Icon |
| airpod02-icon | `Airpod02Icon` | Airpod02 Icon |
| airpod03-icon | `Airpod03Icon` | Airpod03 Icon |
| al-aqsa-mosque-icon | `AlAqsaMosqueIcon` | Al Aqsa Mosque Icon |
| alarm-clock-icon | `AlarmClockIcon` | Alarm Clock Icon |
| album-not-found01-icon | `AlbumNotFound01Icon` | Album Not Found01 Icon |
| album-not-found02-icon | `AlbumNotFound02Icon` | Album Not Found02 Icon |
| album01-icon | `Album01Icon` | Album01 Icon |
| album02-icon | `Album02Icon` | Album02 Icon |
| alert-circle-icon | `AlertCircleIcon` | Alert Circle Icon |
| alert-diamond-icon | `AlertDiamondIcon` | Alert Diamond Icon |
| alert-square-icon | `AlertSquareIcon` | Alert Square Icon |
| alert01-icon | `Alert01Icon` | Alert01 Icon |
| alert02-icon | `Alert02Icon` | Alert02 Icon |
| algorithm-icon | `AlgorithmIcon` | Algorithm Icon |
| alien01-icon | `Alien01Icon` | Alien01 Icon |
| alien02-icon | `Alien02Icon` | Alien02 Icon |
| align-bottom-icon | `AlignBottomIcon` | Align Bottom Icon |
| align-box-bottom-center-icon | `AlignBoxBottomCenterIcon` | Align Box Bottom Center Icon |
| align-box-bottom-left-icon | `AlignBoxBottomLeftIcon` | Align Box Bottom Left Icon |
| align-box-bottom-right-icon | `AlignBoxBottomRightIcon` | Align Box Bottom Right Icon |
| align-box-middle-center-icon | `AlignBoxMiddleCenterIcon` | Align Box Middle Center Icon |
| align-box-middle-left-icon | `AlignBoxMiddleLeftIcon` | Align Box Middle Left Icon |
| align-box-middle-right-icon | `AlignBoxMiddleRightIcon` | Align Box Middle Right Icon |
| align-box-top-center-icon | `AlignBoxTopCenterIcon` | Align Box Top Center Icon |
| align-box-top-left-icon | `AlignBoxTopLeftIcon` | Align Box Top Left Icon |
| align-box-top-right-icon | `AlignBoxTopRightIcon` | Align Box Top Right Icon |
| align-horizontal-center-icon | `AlignHorizontalCenterIcon` | Align Horizontal Center Icon |
| align-key-object-icon | `AlignKeyObjectIcon` | Align Key Object Icon |
| align-left-icon | `AlignLeftIcon` | Align Left Icon |
| align-right-icon | `AlignRightIcon` | Align Right Icon |
| align-selection-icon | `AlignSelectionIcon` | Align Selection Icon |
| align-top-icon | `AlignTopIcon` | Align Top Icon |
| align-vertical-center-icon | `AlignVerticalCenterIcon` | Align Vertical Center Icon |
| all-bookmark-icon | `AllBookmarkIcon` | All Bookmark Icon |
| allah-icon | `AllahIcon` | Allah Icon |
| alms-icon | `AlmsIcon` | Alms Icon |
| alpha-circle-icon | `AlphaCircleIcon` | Alpha Circle Icon |
| alpha-icon | `AlphaIcon` | Alpha Icon |
| alpha-square-icon | `AlphaSquareIcon` | Alpha Square Icon |
| alphabet-arabic-icon | `AlphabetArabicIcon` | Alphabet Arabic Icon |
| alphabet-bangla-icon | `AlphabetBanglaIcon` | Alphabet Bangla Icon |
| alphabet-chinese-icon | `AlphabetChineseIcon` | Alphabet Chinese Icon |
| alphabet-greek-icon | `AlphabetGreekIcon` | Alphabet Greek Icon |
| alphabet-hebrew-icon | `AlphabetHebrewIcon` | Alphabet Hebrew Icon |
| alphabet-hindi-icon | `AlphabetHindiIcon` | Alphabet Hindi Icon |
| alphabet-japanese-icon | `AlphabetJapaneseIcon` | Alphabet Japanese Icon |
| alphabet-korean-icon | `AlphabetKoreanIcon` | Alphabet Korean Icon |
| alphabet-thai-icon | `AlphabetThaiIcon` | Alphabet Thai Icon |
| ambulance-icon | `AmbulanceIcon` | Ambulance Icon |
| american-football-icon | `AmericanFootballIcon` | American Football Icon |
| amie-icon | `AmieIcon` | Amie Icon |
| ampoule-icon | `AmpouleIcon` | Ampoule Icon |
| analysis-text-link-icon | `AnalysisTextLinkIcon` | Analysis Text Link Icon |
| analytics-down-icon | `AnalyticsDownIcon` | Analytics Down Icon |
| analytics-up-icon | `AnalyticsUpIcon` | Analytics Up Icon |
| analytics01-icon | `Analytics01Icon` | Analytics01 Icon |
| analytics02-icon | `Analytics02Icon` | Analytics02 Icon |
| anchor-point-icon | `AnchorPointIcon` | Anchor Point Icon |
| android-icon | `AndroidIcon` | Android Icon |
| angel-icon | `AngelIcon` | Angel Icon |
| angle-icon | `AngleIcon` | Angle Icon |
| angle01-icon | `Angle01Icon` | Angle01 Icon |
| angry-bird-icon | `AngryBirdIcon` | Angry Bird Icon |
| angry-icon | `AngryIcon` | Angry Icon |
| anonymous-icon | `AnonymousIcon` | Anonymous Icon |
| api-icon | `ApiIcon` | Api Icon |
| app-store-icon | `AppStoreIcon` | App Store Icon |
| apple-finder-icon | `AppleFinderIcon` | Apple Finder Icon |
| apple-icon | `AppleIcon` | Apple Icon |
| apple-news-icon | `AppleNewsIcon` | Apple News Icon |
| apple-pie-icon | `ApplePieIcon` | Apple Pie Icon |
| apple-reminder-icon | `AppleReminderIcon` | Apple Reminder Icon |
| apple-stocks-icon | `AppleStocksIcon` | Apple Stocks Icon |
| apple01-icon | `Apple01Icon` | Apple01 Icon |
| approximately-equal-circle-icon | `ApproximatelyEqualCircleIcon` | Approximately Equal Circle Icon |
| approximately-equal-icon | `ApproximatelyEqualIcon` | Approximately Equal Icon |
| approximately-equal-square-icon | `ApproximatelyEqualSquareIcon` | Approximately Equal Square Icon |
| apricot-icon | `ApricotIcon` | Apricot Icon |
| apron-icon | `ApronIcon` | Apron Icon |
| arc-browser-icon | `ArcBrowserIcon` | Arc Browser Icon |
| archer-icon | `ArcherIcon` | Archer Icon |
| archive-icon | `ArchiveIcon` | Archive Icon |
| archive01-icon | `Archive01Icon` | Archive01 Icon |
| archive02-icon | `Archive02Icon` | Archive02 Icon |
| armored-boot-icon | `ArmoredBootIcon` | Armored Boot Icon |
| arrange-by-letters-a-z-icon | `ArrangeByLettersAZIcon` | Arrange By Letters A Z Icon |
| arrange-by-letters-z-a-icon | `ArrangeByLettersZAIcon` | Arrange By Letters Z A Icon |
| arrange-by-numbers19-icon | `ArrangeByNumbers19Icon` | Arrange By Numbers19 Icon |
| arrange-by-numbers91-icon | `ArrangeByNumbers91Icon` | Arrange By Numbers91 Icon |
| arrange-icon | `ArrangeIcon` | Arrange Icon |
| arrow-all-direction-icon | `ArrowAllDirectionIcon` | Arrow All Direction Icon |
| arrow-data-transfer-diagonal-icon | `ArrowDataTransferDiagonalIcon` | Arrow Data Transfer Diagonal Icon |
| arrow-data-transfer-horizontal-icon | `ArrowDataTransferHorizontalIcon` | Arrow Data Transfer Horizontal Icon |
| arrow-data-transfer-vertical-icon | `ArrowDataTransferVerticalIcon` | Arrow Data Transfer Vertical Icon |
| arrow-diagonal-icon | `ArrowDiagonalIcon` | Arrow Diagonal Icon |
| arrow-down-double-icon | `ArrowDownDoubleIcon` | Arrow Down Double Icon |
| arrow-down-left01-icon | `ArrowDownLeft01Icon` | Arrow Down Left01 Icon |
| arrow-down-left02-icon | `ArrowDownLeft02Icon` | Arrow Down Left02 Icon |
| arrow-down-right01-icon | `ArrowDownRight01Icon` | Arrow Down Right01 Icon |
| arrow-down-right02-icon | `ArrowDownRight02Icon` | Arrow Down Right02 Icon |
| arrow-down01-icon | `ArrowDown01Icon` | Arrow Down01 Icon |
| arrow-down02-icon | `ArrowDown02Icon` | Arrow Down02 Icon |
| arrow-down03-icon | `ArrowDown03Icon` | Arrow Down03 Icon |
| arrow-down04-icon | `ArrowDown04Icon` | Arrow Down04 Icon |
| arrow-down05-icon | `ArrowDown05Icon` | Arrow Down05 Icon |
| arrow-expand-diagonal01-icon | `ArrowExpandDiagonal01Icon` | Arrow Expand Diagonal01 Icon |
| arrow-expand-diagonal02-icon | `ArrowExpandDiagonal02Icon` | Arrow Expand Diagonal02 Icon |
| arrow-expand-icon | `ArrowExpandIcon` | Arrow Expand Icon |
| arrow-expand01-icon | `ArrowExpand01Icon` | Arrow Expand01 Icon |
| arrow-expand02-icon | `ArrowExpand02Icon` | Arrow Expand02 Icon |
| arrow-horizontal-icon | `ArrowHorizontalIcon` | Arrow Horizontal Icon |
| arrow-left-double-icon | `ArrowLeftDoubleIcon` | Arrow Left Double Icon |
| arrow-left-right-icon | `ArrowLeftRightIcon` | Arrow Left Right Icon |
| arrow-left01-icon | `ArrowLeft01Icon` | Arrow Left01 Icon |
| arrow-left02-icon | `ArrowLeft02Icon` | Arrow Left02 Icon |
| arrow-left03-icon | `ArrowLeft03Icon` | Arrow Left03 Icon |
| arrow-left04-icon | `ArrowLeft04Icon` | Arrow Left04 Icon |
| arrow-left05-icon | `ArrowLeft05Icon` | Arrow Left05 Icon |
| arrow-move-down-left-icon | `ArrowMoveDownLeftIcon` | Arrow Move Down Left Icon |
| arrow-move-down-right-icon | `ArrowMoveDownRightIcon` | Arrow Move Down Right Icon |
| arrow-move-left-down-icon | `ArrowMoveLeftDownIcon` | Arrow Move Left Down Icon |
| arrow-move-right-down-icon | `ArrowMoveRightDownIcon` | Arrow Move Right Down Icon |
| arrow-move-up-left-icon | `ArrowMoveUpLeftIcon` | Arrow Move Up Left Icon |
| arrow-move-up-right-icon | `ArrowMoveUpRightIcon` | Arrow Move Up Right Icon |
| arrow-reload-horizontal-icon | `ArrowReloadHorizontalIcon` | Arrow Reload Horizontal Icon |
| arrow-reload-vertical-icon | `ArrowReloadVerticalIcon` | Arrow Reload Vertical Icon |
| arrow-right-double-icon | `ArrowRightDoubleIcon` | Arrow Right Double Icon |
| arrow-right01-icon | `ArrowRight01Icon` | Arrow Right01 Icon |
| arrow-right02-icon | `ArrowRight02Icon` | Arrow Right02 Icon |
| arrow-right03-icon | `ArrowRight03Icon` | Arrow Right03 Icon |
| arrow-right04-icon | `ArrowRight04Icon` | Arrow Right04 Icon |
| arrow-right05-icon | `ArrowRight05Icon` | Arrow Right05 Icon |
| arrow-shrink-icon | `ArrowShrinkIcon` | Arrow Shrink Icon |
| arrow-shrink01-icon | `ArrowShrink01Icon` | Arrow Shrink01 Icon |
| arrow-shrink02-icon | `ArrowShrink02Icon` | Arrow Shrink02 Icon |
| arrow-turn-backward-icon | `ArrowTurnBackwardIcon` | Arrow Turn Backward Icon |
| arrow-turn-down-icon | `ArrowTurnDownIcon` | Arrow Turn Down Icon |
| arrow-turn-forward-icon | `ArrowTurnForwardIcon` | Arrow Turn Forward Icon |
| arrow-turn-up-icon | `ArrowTurnUpIcon` | Arrow Turn Up Icon |
| arrow-up-double-icon | `ArrowUpDoubleIcon` | Arrow Up Double Icon |
| arrow-up-down-icon | `ArrowUpDownIcon` | Arrow Up Down Icon |
| arrow-up-left01-icon | `ArrowUpLeft01Icon` | Arrow Up Left01 Icon |
| arrow-up-left02-icon | `ArrowUpLeft02Icon` | Arrow Up Left02 Icon |
| arrow-up-right01-icon | `ArrowUpRight01Icon` | Arrow Up Right01 Icon |
| arrow-up-right02-icon | `ArrowUpRight02Icon` | Arrow Up Right02 Icon |
| arrow-up01-icon | `ArrowUp01Icon` | Arrow Up01 Icon |
| arrow-up02-icon | `ArrowUp02Icon` | Arrow Up02 Icon |
| arrow-up03-icon | `ArrowUp03Icon` | Arrow Up03 Icon |
| arrow-up04-icon | `ArrowUp04Icon` | Arrow Up04 Icon |
| arrow-up05-icon | `ArrowUp05Icon` | Arrow Up05 Icon |
| arrow-vertical-icon | `ArrowVerticalIcon` | Arrow Vertical Icon |
| artboard-icon | `ArtboardIcon` | Artboard Icon |
| artboard-tool-icon | `ArtboardToolIcon` | Artboard Tool Icon |
| artificial-intelligence01-icon | `ArtificialIntelligence01Icon` | Artificial Intelligence01 Icon |
| artificial-intelligence02-icon | `ArtificialIntelligence02Icon` | Artificial Intelligence02 Icon |
| artificial-intelligence03-icon | `ArtificialIntelligence03Icon` | Artificial Intelligence03 Icon |
| artificial-intelligence04-icon | `ArtificialIntelligence04Icon` | Artificial Intelligence04 Icon |
| artificial-intelligence05-icon | `ArtificialIntelligence05Icon` | Artificial Intelligence05 Icon |
| artificial-intelligence06-icon | `ArtificialIntelligence06Icon` | Artificial Intelligence06 Icon |
| artificial-intelligence07-icon | `ArtificialIntelligence07Icon` | Artificial Intelligence07 Icon |
| aspect-ratio-icon | `AspectRatioIcon` | Aspect Ratio Icon |
| asteroid01-icon | `Asteroid01Icon` | Asteroid01 Icon |
| asteroid02-icon | `Asteroid02Icon` | Asteroid02 Icon |
| astronaut01-icon | `Astronaut01Icon` | Astronaut01 Icon |
| astronaut02-icon | `Astronaut02Icon` | Astronaut02 Icon |
| at-icon | `AtIcon` | At Icon |
| atm01-icon | `Atm01Icon` | Atm01 Icon |
| atm02-icon | `Atm02Icon` | Atm02 Icon |
| atom01-icon | `Atom01Icon` | Atom01 Icon |
| atom02-icon | `Atom02Icon` | Atom02 Icon |
| atomic-power-icon | `AtomicPowerIcon` | Atomic Power Icon |
| attachment-circle-icon | `AttachmentCircleIcon` | Attachment Circle Icon |
| attachment-icon | `AttachmentIcon` | Attachment Icon |
| attachment-square-icon | `AttachmentSquareIcon` | Attachment Square Icon |
| attachment01-icon | `Attachment01Icon` | Attachment01 Icon |
| attachment02-icon | `Attachment02Icon` | Attachment02 Icon |
| auction-icon | `AuctionIcon` | Auction Icon |
| audio-book01-icon | `AudioBook01Icon` | Audio Book01 Icon |
| audio-book02-icon | `AudioBook02Icon` | Audio Book02 Icon |
| audio-book03-icon | `AudioBook03Icon` | Audio Book03 Icon |
| audio-book04-icon | `AudioBook04Icon` | Audio Book04 Icon |
| audit01-icon | `Audit01Icon` | Audit01 Icon |
| audit02-icon | `Audit02Icon` | Audit02 Icon |
| augmented-reality-ar-icon | `AugmentedRealityArIcon` | Augmented Reality Ar Icon |
| authorized-icon | `AuthorizedIcon` | Authorized Icon |
| auto-conversations-icon | `AutoConversationsIcon` | Auto Conversations Icon |
| automotive-battery01-icon | `AutomotiveBattery01Icon` | Automotive Battery01 Icon |
| automotive-battery02-icon | `AutomotiveBattery02Icon` | Automotive Battery02 Icon |
| avalanche-icon | `AvalancheIcon` | Avalanche Icon |
| avocado-icon | `AvocadoIcon` | Avocado Icon |
| award01-icon | `Award01Icon` | Award01 Icon |
| award02-icon | `Award02Icon` | Award02 Icon |
| award03-icon | `Award03Icon` | Award03 Icon |
| award04-icon | `Award04Icon` | Award04 Icon |
| award05-icon | `Award05Icon` | Award05 Icon |
| baby-bed01-icon | `BabyBed01Icon` | Baby Bed01 Icon |
| baby-bed02-icon | `BabyBed02Icon` | Baby Bed02 Icon |
| baby-bottle-icon | `BabyBottleIcon` | Baby Bottle Icon |
| baby-boy-dress-icon | `BabyBoyDressIcon` | Baby Boy Dress Icon |
| baby-girl-dress-icon | `BabyGirlDressIcon` | Baby Girl Dress Icon |
| baby01-icon | `Baby01Icon` | Baby01 Icon |
| baby02-icon | `Baby02Icon` | Baby02 Icon |
| backpack01-icon | `Backpack01Icon` | Backpack01 Icon |
| backpack02-icon | `Backpack02Icon` | Backpack02 Icon |
| backpack03-icon | `Backpack03Icon` | Backpack03 Icon |
| backward01-icon | `Backward01Icon` | Backward01 Icon |
| backward02-icon | `Backward02Icon` | Backward02 Icon |
| bacteria-icon | `BacteriaIcon` | Bacteria Icon |
| badminton-icon | `BadmintonIcon` | Badminton Icon |
| badminton-shuttle-icon | `BadmintonShuttleIcon` | Badminton Shuttle Icon |
| banana-icon | `BananaIcon` | Banana Icon |
| bandage-icon | `BandageIcon` | Bandage Icon |
| bank-icon | `BankIcon` | Bank Icon |
| bar-code01-icon | `BarCode01Icon` | Bar Code01 Icon |
| bar-code02-icon | `BarCode02Icon` | Bar Code02 Icon |
| barns-icon | `BarnsIcon` | Barns Icon |
| baseball-bat-icon | `BaseballBatIcon` | Baseball Bat Icon |
| baseball-helmet-icon | `BaseballHelmetIcon` | Baseball Helmet Icon |
| baseball-icon | `BaseballIcon` | Baseball Icon |
| basketball-hoop-icon | `BasketballHoopIcon` | Basketball Hoop Icon |
| basketball01-icon | `Basketball01Icon` | Basketball01 Icon |
| basketball02-icon | `Basketball02Icon` | Basketball02 Icon |
| bathtub01-icon | `Bathtub01Icon` | Bathtub01 Icon |
| bathtub02-icon | `Bathtub02Icon` | Bathtub02 Icon |
| batteries-energy-icon | `BatteriesEnergyIcon` | Batteries Energy Icon |
| battery-charging01-icon | `BatteryCharging01Icon` | Battery Charging01 Icon |
| battery-charging02-icon | `BatteryCharging02Icon` | Battery Charging02 Icon |
| battery-eco-charging-icon | `BatteryEcoChargingIcon` | Battery Eco Charging Icon |
| battery-empty-icon | `BatteryEmptyIcon` | Battery Empty Icon |
| battery-full-icon | `BatteryFullIcon` | Battery Full Icon |
| battery-low-icon | `BatteryLowIcon` | Battery Low Icon |
| battery-medium01-icon | `BatteryMedium01Icon` | Battery Medium01 Icon |
| battery-medium02-icon | `BatteryMedium02Icon` | Battery Medium02 Icon |
| bbq-grill-icon | `BbqGrillIcon` | Bbq Grill Icon |
| beach-icon | `BeachIcon` | Beach Icon |
| beater-icon | `BeaterIcon` | Beater Icon |
| bebo-icon | `BeboIcon` | Bebo Icon |
| bed-bunk-icon | `BedBunkIcon` | Bed Bunk Icon |
| bed-double-icon | `BedDoubleIcon` | Bed Double Icon |
| bed-icon | `BedIcon` | Bed Icon |
| bed-single01-icon | `BedSingle01Icon` | Bed Single01 Icon |
| bed-single02-icon | `BedSingle02Icon` | Bed Single02 Icon |
| bedug01-icon | `Bedug01Icon` | Bedug01 Icon |
| bedug02-icon | `Bedug02Icon` | Bedug02 Icon |
| behance01-icon | `Behance01Icon` | Behance01 Icon |
| behance02-icon | `Behance02Icon` | Behance02 Icon |
| belt-icon | `BeltIcon` | Belt Icon |
| bend-tool-icon | `BendToolIcon` | Bend Tool Icon |
| berlin-icon | `BerlinIcon` | Berlin Icon |
| berlin-tower-icon | `BerlinTowerIcon` | Berlin Tower Icon |
| beta-icon | `BetaIcon` | Beta Icon |
| bicycle-icon | `BicycleIcon` | Bicycle Icon |
| bicycle01-icon | `Bicycle01Icon` | Bicycle01 Icon |
| billiard01-icon | `Billiard01Icon` | Billiard01 Icon |
| billiard02-icon | `Billiard02Icon` | Billiard02 Icon |
| binary-code-icon | `BinaryCodeIcon` | Binary Code Icon |
| bing-icon | `BingIcon` | Bing Icon |
| bio-energy-icon | `BioEnergyIcon` | Bio Energy Icon |
| biomass-energy-icon | `BiomassEnergyIcon` | Biomass Energy Icon |
| birthday-cake-icon | `BirthdayCakeIcon` | Birthday Cake Icon |
| biscuit-icon | `BiscuitIcon` | Biscuit Icon |
| bitcoin-bag-icon | `BitcoinBagIcon` | Bitcoin Bag Icon |
| bitcoin-circle-icon | `BitcoinCircleIcon` | Bitcoin Circle Icon |
| bitcoin-cloud-icon | `BitcoinCloudIcon` | Bitcoin Cloud Icon |
| bitcoin-cpu-icon | `BitcoinCpuIcon` | Bitcoin Cpu Icon |
| bitcoin-credit-card-icon | `BitcoinCreditCardIcon` | Bitcoin Credit Card Icon |
| bitcoin-database-icon | `BitcoinDatabaseIcon` | Bitcoin Database Icon |
| bitcoin-down01-icon | `BitcoinDown01Icon` | Bitcoin Down01 Icon |
| bitcoin-down02-icon | `BitcoinDown02Icon` | Bitcoin Down02 Icon |
| bitcoin-ellipse-icon | `BitcoinEllipseIcon` | Bitcoin Ellipse Icon |
| bitcoin-eye-icon | `BitcoinEyeIcon` | Bitcoin Eye Icon |
| bitcoin-filter-icon | `BitcoinFilterIcon` | Bitcoin Filter Icon |
| bitcoin-flashdisk-icon | `BitcoinFlashdiskIcon` | Bitcoin Flashdisk Icon |
| bitcoin-graph-icon | `BitcoinGraphIcon` | Bitcoin Graph Icon |
| bitcoin-icon | `BitcoinIcon` | Bitcoin Icon |
| bitcoin-invoice-icon | `BitcoinInvoiceIcon` | Bitcoin Invoice Icon |
| bitcoin-key-icon | `BitcoinKeyIcon` | Bitcoin Key Icon |
| bitcoin-location-icon | `BitcoinLocationIcon` | Bitcoin Location Icon |
| bitcoin-lock-icon | `BitcoinLockIcon` | Bitcoin Lock Icon |
| bitcoin-mail-icon | `BitcoinMailIcon` | Bitcoin Mail Icon |
| bitcoin-mind-icon | `BitcoinMindIcon` | Bitcoin Mind Icon |
| bitcoin-money01-icon | `BitcoinMoney01Icon` | Bitcoin Money01 Icon |
| bitcoin-money02-icon | `BitcoinMoney02Icon` | Bitcoin Money02 Icon |
| bitcoin-pie-chart-icon | `BitcoinPieChartIcon` | Bitcoin Pie Chart Icon |
| bitcoin-piggy-bank-icon | `BitcoinPiggyBankIcon` | Bitcoin Piggy Bank Icon |
| bitcoin-presentation-icon | `BitcoinPresentationIcon` | Bitcoin Presentation Icon |
| bitcoin-receipt-icon | `BitcoinReceiptIcon` | Bitcoin Receipt Icon |
| bitcoin-receive-icon | `BitcoinReceiveIcon` | Bitcoin Receive Icon |
| bitcoin-rectangle-icon | `BitcoinRectangleIcon` | Bitcoin Rectangle Icon |
| bitcoin-safe-icon | `BitcoinSafeIcon` | Bitcoin Safe Icon |
| bitcoin-search-icon | `BitcoinSearchIcon` | Bitcoin Search Icon |
| bitcoin-send-icon | `BitcoinSendIcon` | Bitcoin Send Icon |
| bitcoin-setting-icon | `BitcoinSettingIcon` | Bitcoin Setting Icon |
| bitcoin-shield-icon | `BitcoinShieldIcon` | Bitcoin Shield Icon |
| bitcoin-shopping-icon | `BitcoinShoppingIcon` | Bitcoin Shopping Icon |
| bitcoin-smartphone01-icon | `BitcoinSmartphone01Icon` | Bitcoin Smartphone01 Icon |
| bitcoin-smartphone02-icon | `BitcoinSmartphone02Icon` | Bitcoin Smartphone02 Icon |
| bitcoin-square-icon | `BitcoinSquareIcon` | Bitcoin Square Icon |
| bitcoin-store-icon | `BitcoinStoreIcon` | Bitcoin Store Icon |
| bitcoin-tag-icon | `BitcoinTagIcon` | Bitcoin Tag Icon |
| bitcoin-target-icon | `BitcoinTargetIcon` | Bitcoin Target Icon |
| bitcoin-transaction-icon | `BitcoinTransactionIcon` | Bitcoin Transaction Icon |
| bitcoin-up01-icon | `BitcoinUp01Icon` | Bitcoin Up01 Icon |
| bitcoin-up02-icon | `BitcoinUp02Icon` | Bitcoin Up02 Icon |
| bitcoin-wallet-icon | `BitcoinWalletIcon` | Bitcoin Wallet Icon |
| bitcoin-withdraw-icon | `BitcoinWithdrawIcon` | Bitcoin Withdraw Icon |
| bitcoin01-icon | `Bitcoin01Icon` | Bitcoin01 Icon |
| bitcoin02-icon | `Bitcoin02Icon` | Bitcoin02 Icon |
| bitcoin03-icon | `Bitcoin03Icon` | Bitcoin03 Icon |
| bitcoin04-icon | `Bitcoin04Icon` | Bitcoin04 Icon |
| black-hole-icon | `BlackHoleIcon` | Black Hole Icon |
| black-hole01-icon | `BlackHole01Icon` | Black Hole01 Icon |
| blend-icon | `BlendIcon` | Blend Icon |
| blender-icon | `BlenderIcon` | Blender Icon |
| block-game-icon | `BlockGameIcon` | Block Game Icon |
| blockchain01-icon | `Blockchain01Icon` | Blockchain01 Icon |
| blockchain02-icon | `Blockchain02Icon` | Blockchain02 Icon |
| blockchain03-icon | `Blockchain03Icon` | Blockchain03 Icon |
| blockchain04-icon | `Blockchain04Icon` | Blockchain04 Icon |
| blockchain05-icon | `Blockchain05Icon` | Blockchain05 Icon |
| blockchain06-icon | `Blockchain06Icon` | Blockchain06 Icon |
| blockchain07-icon | `Blockchain07Icon` | Blockchain07 Icon |
| blogger-icon | `BloggerIcon` | Blogger Icon |
| blood-bag-icon | `BloodBagIcon` | Blood Bag Icon |
| blood-bottle-icon | `BloodBottleIcon` | Blood Bottle Icon |
| blood-icon | `BloodIcon` | Blood Icon |
| blood-pressure-icon | `BloodPressureIcon` | Blood Pressure Icon |
| blood-type-icon | `BloodTypeIcon` | Blood Type Icon |
| bluetooth-circle-icon | `BluetoothCircleIcon` | Bluetooth Circle Icon |
| bluetooth-icon | `BluetoothIcon` | Bluetooth Icon |
| bluetooth-not-connected-icon | `BluetoothNotConnectedIcon` | Bluetooth Not Connected Icon |
| bluetooth-search-icon | `BluetoothSearchIcon` | Bluetooth Search Icon |
| bluetooth-square-icon | `BluetoothSquareIcon` | Bluetooth Square Icon |
| blur-icon | `BlurIcon` | Blur Icon |
| blush-brush01-icon | `BlushBrush01Icon` | Blush Brush01 Icon |
| blush-brush02-icon | `BlushBrush02Icon` | Blush Brush02 Icon |
| board-math-icon | `BoardMathIcon` | Board Math Icon |
| boat-icon | `BoatIcon` | Boat Icon |
| body-armor-icon | `BodyArmorIcon` | Body Armor Icon |
| body-part-leg-icon | `BodyPartLegIcon` | Body Part Leg Icon |
| body-part-muscle-icon | `BodyPartMuscleIcon` | Body Part Muscle Icon |
| body-part-six-pack-icon | `BodyPartSixPackIcon` | Body Part Six Pack Icon |
| body-soap-icon | `BodySoapIcon` | Body Soap Icon |
| body-weight-icon | `BodyWeightIcon` | Body Weight Icon |
| bomb-icon | `BombIcon` | Bomb Icon |
| bone01-icon | `Bone01Icon` | Bone01 Icon |
| bone02-icon | `Bone02Icon` | Bone02 Icon |
| book-bookmark01-icon | `BookBookmark01Icon` | Book Bookmark01 Icon |
| book-bookmark02-icon | `BookBookmark02Icon` | Book Bookmark02 Icon |
| book-download-icon | `BookDownloadIcon` | Book Download Icon |
| book-edit-icon | `BookEditIcon` | Book Edit Icon |
| book-open01-icon | `BookOpen01Icon` | Book Open01 Icon |
| book-open02-icon | `BookOpen02Icon` | Book Open02 Icon |
| book-upload-icon | `BookUploadIcon` | Book Upload Icon |
| book01-icon | `Book01Icon` | Book01 Icon |
| book02-icon | `Book02Icon` | Book02 Icon |
| book03-icon | `Book03Icon` | Book03 Icon |
| book04-icon | `Book04Icon` | Book04 Icon |
| bookmark-add01-icon | `BookmarkAdd01Icon` | Bookmark Add01 Icon |
| bookmark-add02-icon | `BookmarkAdd02Icon` | Bookmark Add02 Icon |
| bookmark-block01-icon | `BookmarkBlock01Icon` | Bookmark Block01 Icon |
| bookmark-block02-icon | `BookmarkBlock02Icon` | Bookmark Block02 Icon |
| bookmark-check01-icon | `BookmarkCheck01Icon` | Bookmark Check01 Icon |
| bookmark-check02-icon | `BookmarkCheck02Icon` | Bookmark Check02 Icon |
| bookmark-minus01-icon | `BookmarkMinus01Icon` | Bookmark Minus01 Icon |
| bookmark-minus02-icon | `BookmarkMinus02Icon` | Bookmark Minus02 Icon |
| bookmark-off01-icon | `BookmarkOff01Icon` | Bookmark Off01 Icon |
| bookmark-off02-icon | `BookmarkOff02Icon` | Bookmark Off02 Icon |
| bookmark-remove01-icon | `BookmarkRemove01Icon` | Bookmark Remove01 Icon |
| bookmark-remove02-icon | `BookmarkRemove02Icon` | Bookmark Remove02 Icon |
| bookmark01-icon | `Bookmark01Icon` | Bookmark01 Icon |
| bookmark02-icon | `Bookmark02Icon` | Bookmark02 Icon |
| bookmark03-icon | `Bookmark03Icon` | Bookmark03 Icon |
| books01-icon | `Books01Icon` | Books01 Icon |
| books02-icon | `Books02Icon` | Books02 Icon |
| bookshelf01-icon | `Bookshelf01Icon` | Bookshelf01 Icon |
| bookshelf02-icon | `Bookshelf02Icon` | Bookshelf02 Icon |
| bookshelf03-icon | `Bookshelf03Icon` | Bookshelf03 Icon |
| bootstrap-icon | `BootstrapIcon` | Bootstrap Icon |
| border-all01-icon | `BorderAll01Icon` | Border All01 Icon |
| border-all02-icon | `BorderAll02Icon` | Border All02 Icon |
| border-bottom01-icon | `BorderBottom01Icon` | Border Bottom01 Icon |
| border-bottom02-icon | `BorderBottom02Icon` | Border Bottom02 Icon |
| border-full-icon | `BorderFullIcon` | Border Full Icon |
| border-horizontal-icon | `BorderHorizontalIcon` | Border Horizontal Icon |
| border-inner-icon | `BorderInnerIcon` | Border Inner Icon |
| border-left01-icon | `BorderLeft01Icon` | Border Left01 Icon |
| border-left02-icon | `BorderLeft02Icon` | Border Left02 Icon |
| border-none01-icon | `BorderNone01Icon` | Border None01 Icon |
| border-none02-icon | `BorderNone02Icon` | Border None02 Icon |
| border-right01-icon | `BorderRight01Icon` | Border Right01 Icon |
| border-right02-icon | `BorderRight02Icon` | Border Right02 Icon |
| border-top01-icon | `BorderTop01Icon` | Border Top01 Icon |
| border-top02-icon | `BorderTop02Icon` | Border Top02 Icon |
| border-vertical-icon | `BorderVerticalIcon` | Border Vertical Icon |
| borobudur-icon | `BorobudurIcon` | Borobudur Icon |
| bot-icon | `BotIcon` | Bot Icon |
| bounce-left-icon | `BounceLeftIcon` | Bounce Left Icon |
| bounce-right-icon | `BounceRightIcon` | Bounce Right Icon |
| bounding-box-icon | `BoundingBoxIcon` | Bounding Box Icon |
| bow-tie-icon | `BowTieIcon` | Bow Tie Icon |
| bowling-icon | `BowlingIcon` | Bowling Icon |
| bowling-pins-icon | `BowlingPinsIcon` | Bowling Pins Icon |
| boxer-icon | `BoxerIcon` | Boxer Icon |
| boxing-bag-icon | `BoxingBagIcon` | Boxing Bag Icon |
| boxing-glove-icon | `BoxingGloveIcon` | Boxing Glove Icon |
| boxing-glove01-icon | `BoxingGlove01Icon` | Boxing Glove01 Icon |
| brain-icon | `BrainIcon` | Brain Icon |
| brain01-icon | `Brain01Icon` | Brain01 Icon |
| brain02-icon | `Brain02Icon` | Brain02 Icon |
| bread01-icon | `Bread01Icon` | Bread01 Icon |
| bread02-icon | `Bread02Icon` | Bread02 Icon |
| bread03-icon | `Bread03Icon` | Bread03 Icon |
| bread04-icon | `Bread04Icon` | Bread04 Icon |
| breast-pump-icon | `BreastPumpIcon` | Breast Pump Icon |
| bridge-icon | `BridgeIcon` | Bridge Icon |
| briefcase-dollar-icon | `BriefcaseDollarIcon` | Briefcase Dollar Icon |
| briefcase01-icon | `Briefcase01Icon` | Briefcase01 Icon |
| briefcase02-icon | `Briefcase02Icon` | Briefcase02 Icon |
| briefcase03-icon | `Briefcase03Icon` | Briefcase03 Icon |
| briefcase04-icon | `Briefcase04Icon` | Briefcase04 Icon |
| briefcase05-icon | `Briefcase05Icon` | Briefcase05 Icon |
| briefcase06-icon | `Briefcase06Icon` | Briefcase06 Icon |
| briefcase07-icon | `Briefcase07Icon` | Briefcase07 Icon |
| briefcase08-icon | `Briefcase08Icon` | Briefcase08 Icon |
| briefcase09-icon | `Briefcase09Icon` | Briefcase09 Icon |
| broccoli-icon | `BroccoliIcon` | Broccoli Icon |
| brochure-icon | `BrochureIcon` | Brochure Icon |
| broken-bone-icon | `BrokenBoneIcon` | Broken Bone Icon |
| browser-icon | `BrowserIcon` | Browser Icon |
| brush-icon | `BrushIcon` | Brush Icon |
| bubble-chat-add-icon | `BubbleChatAddIcon` | Bubble Chat Add Icon |
| bubble-chat-blocked-icon | `BubbleChatBlockedIcon` | Bubble Chat Blocked Icon |
| bubble-chat-cancel-icon | `BubbleChatCancelIcon` | Bubble Chat Cancel Icon |
| bubble-chat-delay-icon | `BubbleChatDelayIcon` | Bubble Chat Delay Icon |
| bubble-chat-done-icon | `BubbleChatDoneIcon` | Bubble Chat Done Icon |
| bubble-chat-download01-icon | `BubbleChatDownload01Icon` | Bubble Chat Download01 Icon |
| bubble-chat-download02-icon | `BubbleChatDownload02Icon` | Bubble Chat Download02 Icon |
| bubble-chat-edit-icon | `BubbleChatEditIcon` | Bubble Chat Edit Icon |
| bubble-chat-favourite-icon | `BubbleChatFavouriteIcon` | Bubble Chat Favourite Icon |
| bubble-chat-icon | `BubbleChatIcon` | Bubble Chat Icon |
| bubble-chat-income-icon | `BubbleChatIncomeIcon` | Bubble Chat Income Icon |
| bubble-chat-lock-icon | `BubbleChatLockIcon` | Bubble Chat Lock Icon |
| bubble-chat-notification-icon | `BubbleChatNotificationIcon` | Bubble Chat Notification Icon |
| bubble-chat-outcome-icon | `BubbleChatOutcomeIcon` | Bubble Chat Outcome Icon |
| bubble-chat-preview-icon | `BubbleChatPreviewIcon` | Bubble Chat Preview Icon |
| bubble-chat-question-icon | `BubbleChatQuestionIcon` | Bubble Chat Question Icon |
| bubble-chat-search-icon | `BubbleChatSearchIcon` | Bubble Chat Search Icon |
| bubble-chat-secure-icon | `BubbleChatSecureIcon` | Bubble Chat Secure Icon |
| bubble-chat-translate-icon | `BubbleChatTranslateIcon` | Bubble Chat Translate Icon |
| bubble-chat-unlock-icon | `BubbleChatUnlockIcon` | Bubble Chat Unlock Icon |
| bubble-chat-upload-icon | `BubbleChatUploadIcon` | Bubble Chat Upload Icon |
| bubble-chat-user-icon | `BubbleChatUserIcon` | Bubble Chat User Icon |
| bubble-tea01-icon | `BubbleTea01Icon` | Bubble Tea01 Icon |
| bubble-tea02-icon | `BubbleTea02Icon` | Bubble Tea02 Icon |
| bug01-icon | `Bug01Icon` | Bug01 Icon |
| bug02-icon | `Bug02Icon` | Bug02 Icon |
| building01-icon | `Building01Icon` | Building01 Icon |
| building02-icon | `Building02Icon` | Building02 Icon |
| building03-icon | `Building03Icon` | Building03 Icon |
| building04-icon | `Building04Icon` | Building04 Icon |
| building05-icon | `Building05Icon` | Building05 Icon |
| building06-icon | `Building06Icon` | Building06 Icon |
| bulb-charging-icon | `BulbChargingIcon` | Bulb Charging Icon |
| bulb-icon | `BulbIcon` | Bulb Icon |
| bulletproof-vest-icon | `BulletproofVestIcon` | Bulletproof Vest Icon |
| burj-al-arab-icon | `BurjAlArabIcon` | Burj Al Arab Icon |
| burning-cd-icon | `BurningCdIcon` | Burning Cd Icon |
| bus01-icon | `Bus01Icon` | Bus01 Icon |
| bus02-icon | `Bus02Icon` | Bus02 Icon |
| bus03-icon | `Bus03Icon` | Bus03 Icon |
| c-icon | `CIcon` | C Icon |
| c-programming-icon | `CProgrammingIcon` | C Programming Icon |
| cabinet01-icon | `Cabinet01Icon` | Cabinet01 Icon |
| cabinet02-icon | `Cabinet02Icon` | Cabinet02 Icon |
| cabinet03-icon | `Cabinet03Icon` | Cabinet03 Icon |
| cabinet04-icon | `Cabinet04Icon` | Cabinet04 Icon |
| cable-car-icon | `CableCarIcon` | Cable Car Icon |
| cactus-icon | `CactusIcon` | Cactus Icon |
| caduceus-icon | `CaduceusIcon` | Caduceus Icon |
| calculate-icon | `CalculateIcon` | Calculate Icon |
| calculator-icon | `CalculatorIcon` | Calculator Icon |
| calculator01-icon | `Calculator01Icon` | Calculator01 Icon |
| calendar-add01-icon | `CalendarAdd01Icon` | Calendar Add01 Icon |
| calendar-add02-icon | `CalendarAdd02Icon` | Calendar Add02 Icon |
| calendar-block01-icon | `CalendarBlock01Icon` | Calendar Block01 Icon |
| calendar-block02-icon | `CalendarBlock02Icon` | Calendar Block02 Icon |
| calendar-check-in01-icon | `CalendarCheckIn01Icon` | Calendar Check In01 Icon |
| calendar-check-in02-icon | `CalendarCheckIn02Icon` | Calendar Check In02 Icon |
| calendar-check-out01-icon | `CalendarCheckOut01Icon` | Calendar Check Out01 Icon |
| calendar-check-out02-icon | `CalendarCheckOut02Icon` | Calendar Check Out02 Icon |
| calendar-download01-icon | `CalendarDownload01Icon` | Calendar Download01 Icon |
| calendar-download02-icon | `CalendarDownload02Icon` | Calendar Download02 Icon |
| calendar-favorite01-icon | `CalendarFavorite01Icon` | Calendar Favorite01 Icon |
| calendar-favorite02-icon | `CalendarFavorite02Icon` | Calendar Favorite02 Icon |
| calendar-lock01-icon | `CalendarLock01Icon` | Calendar Lock01 Icon |
| calendar-lock02-icon | `CalendarLock02Icon` | Calendar Lock02 Icon |
| calendar-love01-icon | `CalendarLove01Icon` | Calendar Love01 Icon |
| calendar-love02-icon | `CalendarLove02Icon` | Calendar Love02 Icon |
| calendar-minus01-icon | `CalendarMinus01Icon` | Calendar Minus01 Icon |
| calendar-minus02-icon | `CalendarMinus02Icon` | Calendar Minus02 Icon |
| calendar-remove01-icon | `CalendarRemove01Icon` | Calendar Remove01 Icon |
| calendar-remove02-icon | `CalendarRemove02Icon` | Calendar Remove02 Icon |
| calendar-setting01-icon | `CalendarSetting01Icon` | Calendar Setting01 Icon |
| calendar-setting02-icon | `CalendarSetting02Icon` | Calendar Setting02 Icon |
| calendar-upload01-icon | `CalendarUpload01Icon` | Calendar Upload01 Icon |
| calendar-upload02-icon | `CalendarUpload02Icon` | Calendar Upload02 Icon |
| calendar01-icon | `Calendar01Icon` | Calendar01 Icon |
| calendar02-icon | `Calendar02Icon` | Calendar02 Icon |
| calendar03-icon | `Calendar03Icon` | Calendar03 Icon |
| calendar04-icon | `Calendar04Icon` | Calendar04 Icon |
| call-add-icon | `CallAddIcon` | Call Add Icon |
| call-blocked-icon | `CallBlockedIcon` | Call Blocked Icon |
| call-disabled-icon | `CallDisabledIcon` | Call Disabled Icon |
| call-done-icon | `CallDoneIcon` | Call Done Icon |
| call-end01-icon | `CallEnd01Icon` | Call End01 Icon |
| call-end02-icon | `CallEnd02Icon` | Call End02 Icon |
| call-icon | `CallIcon` | Call Icon |
| call-incoming01-icon | `CallIncoming01Icon` | Call Incoming01 Icon |
| call-incoming02-icon | `CallIncoming02Icon` | Call Incoming02 Icon |
| call-internal-icon | `CallInternalIcon` | Call Internal Icon |
| call-locked-icon | `CallLockedIcon` | Call Locked Icon |
| call-minus-icon | `CallMinusIcon` | Call Minus Icon |
| call-missed01-icon | `CallMissed01Icon` | Call Missed01 Icon |
| call-missed02-icon | `CallMissed02Icon` | Call Missed02 Icon |
| call-outgoing01-icon | `CallOutgoing01Icon` | Call Outgoing01 Icon |
| call-outgoing02-icon | `CallOutgoing02Icon` | Call Outgoing02 Icon |
| call-paused-icon | `CallPausedIcon` | Call Paused Icon |
| call-received-icon | `CallReceivedIcon` | Call Received Icon |
| call-ringing01-icon | `CallRinging01Icon` | Call Ringing01 Icon |
| call-ringing02-icon | `CallRinging02Icon` | Call Ringing02 Icon |
| call-unlocked-icon | `CallUnlockedIcon` | Call Unlocked Icon |
| calling-icon | `CallingIcon` | Calling Icon |
| camel-icon | `CamelIcon` | Camel Icon |
| camera-add01-icon | `CameraAdd01Icon` | Camera Add01 Icon |
| camera-add02-icon | `CameraAdd02Icon` | Camera Add02 Icon |
| camera-automatically01-icon | `CameraAutomatically01Icon` | Camera Automatically01 Icon |
| camera-automatically02-icon | `CameraAutomatically02Icon` | Camera Automatically02 Icon |
| camera-lens-icon | `CameraLensIcon` | Camera Lens Icon |
| camera-microphone01-icon | `CameraMicrophone01Icon` | Camera Microphone01 Icon |
| camera-microphone02-icon | `CameraMicrophone02Icon` | Camera Microphone02 Icon |
| camera-night-mode01-icon | `CameraNightMode01Icon` | Camera Night Mode01 Icon |
| camera-night-mode02-icon | `CameraNightMode02Icon` | Camera Night Mode02 Icon |
| camera-off01-icon | `CameraOff01Icon` | Camera Off01 Icon |
| camera-off02-icon | `CameraOff02Icon` | Camera Off02 Icon |
| camera-rotated01-icon | `CameraRotated01Icon` | Camera Rotated01 Icon |
| camera-rotated02-icon | `CameraRotated02Icon` | Camera Rotated02 Icon |
| camera-smile01-icon | `CameraSmile01Icon` | Camera Smile01 Icon |
| camera-smile02-icon | `CameraSmile02Icon` | Camera Smile02 Icon |
| camera-tripod-icon | `CameraTripodIcon` | Camera Tripod Icon |
| camera-video-icon | `CameraVideoIcon` | Camera Video Icon |
| camera01-icon | `Camera01Icon` | Camera01 Icon |
| camera02-icon | `Camera02Icon` | Camera02 Icon |
| camper-icon | `CamperIcon` | Camper Icon |
| cancel-circle-half-dot-icon | `CancelCircleHalfDotIcon` | Cancel Circle Half Dot Icon |
| cancel-circle-icon | `CancelCircleIcon` | Cancel Circle Icon |
| cancel-square-icon | `CancelSquareIcon` | Cancel Square Icon |
| cancel01-icon | `Cancel01Icon` | Cancel01 Icon |
| cancel02-icon | `Cancel02Icon` | Cancel02 Icon |
| candelier01-icon | `Candelier01Icon` | Candelier01 Icon |
| candelier02-icon | `Candelier02Icon` | Candelier02 Icon |
| canvas-icon | `CanvasIcon` | Canvas Icon |
| cap-icon | `CapIcon` | Cap Icon |
| cap-projecting-icon | `CapProjectingIcon` | Cap Projecting Icon |
| cap-round-icon | `CapRoundIcon` | Cap Round Icon |
| cap-straight-icon | `CapStraightIcon` | Cap Straight Icon |
| capcut-icon | `CapcutIcon` | Capcut Icon |
| capcut-rectangle-icon | `CapcutRectangleIcon` | Capcut Rectangle Icon |
| car-parking01-icon | `CarParking01Icon` | Car Parking01 Icon |
| car-parking02-icon | `CarParking02Icon` | Car Parking02 Icon |
| car01-icon | `Car01Icon` | Car01 Icon |
| car02-icon | `Car02Icon` | Car02 Icon |
| car03-icon | `Car03Icon` | Car03 Icon |
| car04-icon | `Car04Icon` | Car04 Icon |
| caravan-icon | `CaravanIcon` | Caravan Icon |
| card-exchange01-icon | `CardExchange01Icon` | Card Exchange01 Icon |
| card-exchange02-icon | `CardExchange02Icon` | Card Exchange02 Icon |
| cardigan-icon | `CardiganIcon` | Cardigan Icon |
| cardiogram01-icon | `Cardiogram01Icon` | Cardiogram01 Icon |
| cardiogram02-icon | `Cardiogram02Icon` | Cardiogram02 Icon |
| cards01-icon | `Cards01Icon` | Cards01 Icon |
| cards02-icon | `Cards02Icon` | Cards02 Icon |
| cargo-ship-icon | `CargoShipIcon` | Cargo Ship Icon |
| carousel-horizontal-icon | `CarouselHorizontalIcon` | Carousel Horizontal Icon |
| carousel-vertical-icon | `CarouselVerticalIcon` | Carousel Vertical Icon |
| carrot-icon | `CarrotIcon` | Carrot Icon |
| cash01-icon | `Cash01Icon` | Cash01 Icon |
| cash02-icon | `Cash02Icon` | Cash02 Icon |
| cashier-icon | `CashierIcon` | Cashier Icon |
| castle-icon | `CastleIcon` | Castle Icon |
| castle01-icon | `Castle01Icon` | Castle01 Icon |
| castle02-icon | `Castle02Icon` | Castle02 Icon |
| catalogue-icon | `CatalogueIcon` | Catalogue Icon |
| cayan-tower-icon | `CayanTowerIcon` | Cayan Tower Icon |
| cctv-camera-icon | `CctvCameraIcon` | Cctv Camera Icon |
| cd-icon | `CdIcon` | Cd Icon |
| cells-icon | `CellsIcon` | Cells Icon |
| cellular-network-icon | `CellularNetworkIcon` | Cellular Network Icon |
| cellular-network-offline-icon | `CellularNetworkOfflineIcon` | Cellular Network Offline Icon |
| celsius-icon | `CelsiusIcon` | Celsius Icon |
| center-focus-icon | `CenterFocusIcon` | Center Focus Icon |
| central-shaheed-minar-icon | `CentralShaheedMinarIcon` | Central Shaheed Minar Icon |
| centralized-icon | `CentralizedIcon` | Centralized Icon |
| certificate01-icon | `Certificate01Icon` | Certificate01 Icon |
| certificate02-icon | `Certificate02Icon` | Certificate02 Icon |
| chair-barber-icon | `ChairBarberIcon` | Chair Barber Icon |
| chair01-icon | `Chair01Icon` | Chair01 Icon |
| chair02-icon | `Chair02Icon` | Chair02 Icon |
| chair03-icon | `Chair03Icon` | Chair03 Icon |
| chair04-icon | `Chair04Icon` | Chair04 Icon |
| chair05-icon | `Chair05Icon` | Chair05 Icon |
| champion-icon | `ChampionIcon` | Champion Icon |
| change-screen-mode-icon | `ChangeScreenModeIcon` | Change Screen Mode Icon |
| character-phonetic-icon | `CharacterPhoneticIcon` | Character Phonetic Icon |
| charity-icon | `CharityIcon` | Charity Icon |
| chart-average-icon | `ChartAverageIcon` | Chart Average Icon |
| chart-bar-line-icon | `ChartBarLineIcon` | Chart Bar Line Icon |
| chart-breakout-circle-icon | `ChartBreakoutCircleIcon` | Chart Breakout Circle Icon |
| chart-breakout-square-icon | `ChartBreakoutSquareIcon` | Chart Breakout Square Icon |
| chart-bubble01-icon | `ChartBubble01Icon` | Chart Bubble01 Icon |
| chart-bubble02-icon | `ChartBubble02Icon` | Chart Bubble02 Icon |
| chart-column-icon | `ChartColumnIcon` | Chart Column Icon |
| chart-decrease-icon | `ChartDecreaseIcon` | Chart Decrease Icon |
| chart-evaluation-icon | `ChartEvaluationIcon` | Chart Evaluation Icon |
| chart-high-low-icon | `ChartHighLowIcon` | Chart High Low Icon |
| chart-histogram-icon | `ChartHistogramIcon` | Chart Histogram Icon |
| chart-icon | `ChartIcon` | Chart Icon |
| chart-increase-icon | `ChartIncreaseIcon` | Chart Increase Icon |
| chart-line-data01-icon | `ChartLineData01Icon` | Chart Line Data01 Icon |
| chart-line-data02-icon | `ChartLineData02Icon` | Chart Line Data02 Icon |
| chart-line-data03-icon | `ChartLineData03Icon` | Chart Line Data03 Icon |
| chart-maximum-icon | `ChartMaximumIcon` | Chart Maximum Icon |
| chart-medium-icon | `ChartMediumIcon` | Chart Medium Icon |
| chart-minimum-icon | `ChartMinimumIcon` | Chart Minimum Icon |
| chart-radar-icon | `ChartRadarIcon` | Chart Radar Icon |
| chart-relationship-icon | `ChartRelationshipIcon` | Chart Relationship Icon |
| chart-ring-icon | `ChartRingIcon` | Chart Ring Icon |
| chart-rose-icon | `ChartRoseIcon` | Chart Rose Icon |
| chart-scatter-icon | `ChartScatterIcon` | Chart Scatter Icon |
| chat-bot-icon | `ChatBotIcon` | Chat Bot Icon |
| chatting01-icon | `Chatting01Icon` | Chatting01 Icon |
| check-list-icon | `CheckListIcon` | Check List Icon |
| checkmark-badge01-icon | `CheckmarkBadge01Icon` | Checkmark Badge01 Icon |
| checkmark-badge02-icon | `CheckmarkBadge02Icon` | Checkmark Badge02 Icon |
| checkmark-badge03-icon | `CheckmarkBadge03Icon` | Checkmark Badge03 Icon |
| checkmark-badge04-icon | `CheckmarkBadge04Icon` | Checkmark Badge04 Icon |
| checkmark-circle01-icon | `CheckmarkCircle01Icon` | Checkmark Circle01 Icon |
| checkmark-circle02-icon | `CheckmarkCircle02Icon` | Checkmark Circle02 Icon |
| checkmark-circle03-icon | `CheckmarkCircle03Icon` | Checkmark Circle03 Icon |
| checkmark-circle04-icon | `CheckmarkCircle04Icon` | Checkmark Circle04 Icon |
| checkmark-square01-icon | `CheckmarkSquare01Icon` | Checkmark Square01 Icon |
| checkmark-square02-icon | `CheckmarkSquare02Icon` | Checkmark Square02 Icon |
| checkmark-square03-icon | `CheckmarkSquare03Icon` | Checkmark Square03 Icon |
| checkmark-square04-icon | `CheckmarkSquare04Icon` | Checkmark Square04 Icon |
| cheese-cake01-icon | `CheeseCake01Icon` | Cheese Cake01 Icon |
| cheese-cake02-icon | `CheeseCake02Icon` | Cheese Cake02 Icon |
| cheese-icon | `CheeseIcon` | Cheese Icon |
| chef-hat-icon | `ChefHatIcon` | Chef Hat Icon |
| chef-icon | `ChefIcon` | Chef Icon |
| chemistry01-icon | `Chemistry01Icon` | Chemistry01 Icon |
| chemistry02-icon | `Chemistry02Icon` | Chemistry02 Icon |
| chemistry03-icon | `Chemistry03Icon` | Chemistry03 Icon |
| cherry-icon | `CherryIcon` | Cherry Icon |
| chess-pawn-icon | `ChessPawnIcon` | Chess Pawn Icon |
| chess01-icon | `Chess01Icon` | Chess01 Icon |
| chess02-icon | `Chess02Icon` | Chess02 Icon |
| chicken-thighs-icon | `ChickenThighsIcon` | Chicken Thighs Icon |
| chimney-icon | `ChimneyIcon` | Chimney Icon |
| china-temple-icon | `ChinaTempleIcon` | China Temple Icon |
| chip-icon | `ChipIcon` | Chip Icon |
| chip02-icon | `Chip02Icon` | Chip02 Icon |
| chocolate-icon | `ChocolateIcon` | Chocolate Icon |
| chrome-icon | `ChromeIcon` | Chrome Icon |
| chrysler-icon | `ChryslerIcon` | Chrysler Icon |
| church-icon | `ChurchIcon` | Church Icon |
| cinnamon-roll-icon | `CinnamonRollIcon` | Cinnamon Roll Icon |
| circle-arrow-data-transfer-diagonal-icon | `CircleArrowDataTransferDiagonalIcon` | Circle Arrow Data Transfer Diagonal Icon |
| circle-arrow-data-transfer-horizontal-icon | `CircleArrowDataTransferHorizontalIcon` | Circle Arrow Data Transfer Horizontal Icon |
| circle-arrow-data-transfer-vertical-icon | `CircleArrowDataTransferVerticalIcon` | Circle Arrow Data Transfer Vertical Icon |
| circle-arrow-diagonal01-icon | `CircleArrowDiagonal01Icon` | Circle Arrow Diagonal01 Icon |
| circle-arrow-diagonal02-icon | `CircleArrowDiagonal02Icon` | Circle Arrow Diagonal02 Icon |
| circle-arrow-down-double-icon | `CircleArrowDownDoubleIcon` | Circle Arrow Down Double Icon |
| circle-arrow-down-left-icon | `CircleArrowDownLeftIcon` | Circle Arrow Down Left Icon |
| circle-arrow-down-right-icon | `CircleArrowDownRightIcon` | Circle Arrow Down Right Icon |
| circle-arrow-down01-icon | `CircleArrowDown01Icon` | Circle Arrow Down01 Icon |
| circle-arrow-down02-icon | `CircleArrowDown02Icon` | Circle Arrow Down02 Icon |
| circle-arrow-down03-icon | `CircleArrowDown03Icon` | Circle Arrow Down03 Icon |
| circle-arrow-expand01-icon | `CircleArrowExpand01Icon` | Circle Arrow Expand01 Icon |
| circle-arrow-expand02-icon | `CircleArrowExpand02Icon` | Circle Arrow Expand02 Icon |
| circle-arrow-horizontal-icon | `CircleArrowHorizontalIcon` | Circle Arrow Horizontal Icon |
| circle-arrow-left-double-icon | `CircleArrowLeftDoubleIcon` | Circle Arrow Left Double Icon |
| circle-arrow-left-right-icon | `CircleArrowLeftRightIcon` | Circle Arrow Left Right Icon |
| circle-arrow-left01-icon | `CircleArrowLeft01Icon` | Circle Arrow Left01 Icon |
| circle-arrow-left02-icon | `CircleArrowLeft02Icon` | Circle Arrow Left02 Icon |
| circle-arrow-left03-icon | `CircleArrowLeft03Icon` | Circle Arrow Left03 Icon |
| circle-arrow-move-down-left-icon | `CircleArrowMoveDownLeftIcon` | Circle Arrow Move Down Left Icon |
| circle-arrow-move-down-right-icon | `CircleArrowMoveDownRightIcon` | Circle Arrow Move Down Right Icon |
| circle-arrow-move-left-down-icon | `CircleArrowMoveLeftDownIcon` | Circle Arrow Move Left Down Icon |
| circle-arrow-move-right-down-icon | `CircleArrowMoveRightDownIcon` | Circle Arrow Move Right Down Icon |
| circle-arrow-move-up-left-icon | `CircleArrowMoveUpLeftIcon` | Circle Arrow Move Up Left Icon |
| circle-arrow-move-up-right-icon | `CircleArrowMoveUpRightIcon` | Circle Arrow Move Up Right Icon |
| circle-arrow-reload01-icon | `CircleArrowReload01Icon` | Circle Arrow Reload01 Icon |
| circle-arrow-reload02-icon | `CircleArrowReload02Icon` | Circle Arrow Reload02 Icon |
| circle-arrow-right-double-icon | `CircleArrowRightDoubleIcon` | Circle Arrow Right Double Icon |
| circle-arrow-right01-icon | `CircleArrowRight01Icon` | Circle Arrow Right01 Icon |
| circle-arrow-right02-icon | `CircleArrowRight02Icon` | Circle Arrow Right02 Icon |
| circle-arrow-right03-icon | `CircleArrowRight03Icon` | Circle Arrow Right03 Icon |
| circle-arrow-shrink01-icon | `CircleArrowShrink01Icon` | Circle Arrow Shrink01 Icon |
| circle-arrow-shrink02-icon | `CircleArrowShrink02Icon` | Circle Arrow Shrink02 Icon |
| circle-arrow-up-double-icon | `CircleArrowUpDoubleIcon` | Circle Arrow Up Double Icon |
| circle-arrow-up-down-icon | `CircleArrowUpDownIcon` | Circle Arrow Up Down Icon |
| circle-arrow-up-left-icon | `CircleArrowUpLeftIcon` | Circle Arrow Up Left Icon |
| circle-arrow-up-right-icon | `CircleArrowUpRightIcon` | Circle Arrow Up Right Icon |
| circle-arrow-up01-icon | `CircleArrowUp01Icon` | Circle Arrow Up01 Icon |
| circle-arrow-up02-icon | `CircleArrowUp02Icon` | Circle Arrow Up02 Icon |
| circle-arrow-up03-icon | `CircleArrowUp03Icon` | Circle Arrow Up03 Icon |
| circle-arrow-vertical-icon | `CircleArrowVerticalIcon` | Circle Arrow Vertical Icon |
| circle-icon | `CircleIcon` | Circle Icon |
| circle-lock-add01-icon | `CircleLockAdd01Icon` | Circle Lock Add01 Icon |
| circle-lock-add02-icon | `CircleLockAdd02Icon` | Circle Lock Add02 Icon |
| circle-lock-check01-icon | `CircleLockCheck01Icon` | Circle Lock Check01 Icon |
| circle-lock-check02-icon | `CircleLockCheck02Icon` | Circle Lock Check02 Icon |
| circle-lock-minus01-icon | `CircleLockMinus01Icon` | Circle Lock Minus01 Icon |
| circle-lock-minus02-icon | `CircleLockMinus02Icon` | Circle Lock Minus02 Icon |
| circle-lock-remove01-icon | `CircleLockRemove01Icon` | Circle Lock Remove01 Icon |
| circle-lock-remove02-icon | `CircleLockRemove02Icon` | Circle Lock Remove02 Icon |
| circle-lock01-icon | `CircleLock01Icon` | Circle Lock01 Icon |
| circle-lock02-icon | `CircleLock02Icon` | Circle Lock02 Icon |
| circle-password-icon | `CirclePasswordIcon` | Circle Password Icon |
| circle-unlock01-icon | `CircleUnlock01Icon` | Circle Unlock01 Icon |
| circle-unlock02-icon | `CircleUnlock02Icon` | Circle Unlock02 Icon |
| city01-icon | `City01Icon` | City01 Icon |
| city02-icon | `City02Icon` | City02 Icon |
| city03-icon | `City03Icon` | City03 Icon |
| clapping01-icon | `Clapping01Icon` | Clapping01 Icon |
| clapping02-icon | `Clapping02Icon` | Clapping02 Icon |
| cleaning-bucket-icon | `CleaningBucketIcon` | Cleaning Bucket Icon |
| clinic-icon | `ClinicIcon` | Clinic Icon |
| clip-icon | `ClipIcon` | Clip Icon |
| clipboard-icon | `ClipboardIcon` | Clipboard Icon |
| clock01-icon | `Clock01Icon` | Clock01 Icon |
| clock02-icon | `Clock02Icon` | Clock02 Icon |
| clock03-icon | `Clock03Icon` | Clock03 Icon |
| clock04-icon | `Clock04Icon` | Clock04 Icon |
| clock05-icon | `Clock05Icon` | Clock05 Icon |
| closed-caption-alt-icon | `ClosedCaptionAltIcon` | Closed Caption Alt Icon |
| closed-caption-icon | `ClosedCaptionIcon` | Closed Caption Icon |
| clothes-icon | `ClothesIcon` | Clothes Icon |
| cloud-angled-rain-icon | `CloudAngledRainIcon` | Cloud Angled Rain Icon |
| cloud-angled-rain-zap-icon | `CloudAngledRainZapIcon` | Cloud Angled Rain Zap Icon |
| cloud-angled-zap-icon | `CloudAngledZapIcon` | Cloud Angled Zap Icon |
| cloud-big-rain-icon | `CloudBigRainIcon` | Cloud Big Rain Icon |
| cloud-download-icon | `CloudDownloadIcon` | Cloud Download Icon |
| cloud-fast-wind-icon | `CloudFastWindIcon` | Cloud Fast Wind Icon |
| cloud-hailstone-icon | `CloudHailstoneIcon` | Cloud Hailstone Icon |
| cloud-icon | `CloudIcon` | Cloud Icon |
| cloud-little-rain-icon | `CloudLittleRainIcon` | Cloud Little Rain Icon |
| cloud-little-snow-icon | `CloudLittleSnowIcon` | Cloud Little Snow Icon |
| cloud-loading-icon | `CloudLoadingIcon` | Cloud Loading Icon |
| cloud-mid-rain-icon | `CloudMidRainIcon` | Cloud Mid Rain Icon |
| cloud-mid-snow-icon | `CloudMidSnowIcon` | Cloud Mid Snow Icon |
| cloud-saving-done01-icon | `CloudSavingDone01Icon` | Cloud Saving Done01 Icon |
| cloud-saving-done02-icon | `CloudSavingDone02Icon` | Cloud Saving Done02 Icon |
| cloud-server-icon | `CloudServerIcon` | Cloud Server Icon |
| cloud-slow-wind-icon | `CloudSlowWindIcon` | Cloud Slow Wind Icon |
| cloud-snow-icon | `CloudSnowIcon` | Cloud Snow Icon |
| cloud-upload-icon | `CloudUploadIcon` | Cloud Upload Icon |
| clubs01-icon | `Clubs01Icon` | Clubs01 Icon |
| clubs02-icon | `Clubs02Icon` | Clubs02 Icon |
| co-present-icon | `CoPresentIcon` | Co Present Icon |
| code-circle-icon | `CodeCircleIcon` | Code Circle Icon |
| code-folder-icon | `CodeFolderIcon` | Code Folder Icon |
| code-icon | `CodeIcon` | Code Icon |
| code-square-icon | `CodeSquareIcon` | Code Square Icon |
| codesandbox-icon | `CodesandboxIcon` | Codesandbox Icon |
| coffee-beans-icon | `CoffeeBeansIcon` | Coffee Beans Icon |
| coffee01-icon | `Coffee01Icon` | Coffee01 Icon |
| coffee02-icon | `Coffee02Icon` | Coffee02 Icon |
| coins-bitcoin-icon | `CoinsBitcoinIcon` | Coins Bitcoin Icon |
| coins-dollar-icon | `CoinsDollarIcon` | Coins Dollar Icon |
| coins-euro-icon | `CoinsEuroIcon` | Coins Euro Icon |
| coins-pound-icon | `CoinsPoundIcon` | Coins Pound Icon |
| coins-swap-icon | `CoinsSwapIcon` | Coins Swap Icon |
| coins-yen-icon | `CoinsYenIcon` | Coins Yen Icon |
| coins01-icon | `Coins01Icon` | Coins01 Icon |
| coins02-icon | `Coins02Icon` | Coins02 Icon |
| collections-bookmark-icon | `CollectionsBookmarkIcon` | Collections Bookmark Icon |
| color-picker-icon | `ColorPickerIcon` | Color Picker Icon |
| colors-icon | `ColorsIcon` | Colors Icon |
| colosseum-icon | `ColosseumIcon` | Colosseum Icon |
| column-delete-icon | `ColumnDeleteIcon` | Column Delete Icon |
| column-insert-icon | `ColumnInsertIcon` | Column Insert Icon |
| comet01-icon | `Comet01Icon` | Comet01 Icon |
| comet02-icon | `Comet02Icon` | Comet02 Icon |
| coming-soon01-icon | `ComingSoon01Icon` | Coming Soon01 Icon |
| coming-soon02-icon | `ComingSoon02Icon` | Coming Soon02 Icon |
| command-icon | `CommandIcon` | Command Icon |
| command-line-icon | `CommandLineIcon` | Command Line Icon |
| comment-add01-icon | `CommentAdd01Icon` | Comment Add01 Icon |
| comment-add02-icon | `CommentAdd02Icon` | Comment Add02 Icon |
| comment-block01-icon | `CommentBlock01Icon` | Comment Block01 Icon |
| comment-block02-icon | `CommentBlock02Icon` | Comment Block02 Icon |
| comment-remove01-icon | `CommentRemove01Icon` | Comment Remove01 Icon |
| comment-remove02-icon | `CommentRemove02Icon` | Comment Remove02 Icon |
| comment01-icon | `Comment01Icon` | Comment01 Icon |
| comment02-icon | `Comment02Icon` | Comment02 Icon |
| compass-icon | `CompassIcon` | Compass Icon |
| compass01-icon | `Compass01Icon` | Compass01 Icon |
| complaint-icon | `ComplaintIcon` | Complaint Icon |
| computer-add-icon | `ComputerAddIcon` | Computer Add Icon |
| computer-check-icon | `ComputerCheckIcon` | Computer Check Icon |
| computer-cloud-icon | `ComputerCloudIcon` | Computer Cloud Icon |
| computer-desk01-icon | `ComputerDesk01Icon` | Computer Desk01 Icon |
| computer-desk02-icon | `ComputerDesk02Icon` | Computer Desk02 Icon |
| computer-desk03-icon | `ComputerDesk03Icon` | Computer Desk03 Icon |
| computer-dollar-icon | `ComputerDollarIcon` | Computer Dollar Icon |
| computer-icon | `ComputerIcon` | Computer Icon |
| computer-phone-sync-icon | `ComputerPhoneSyncIcon` | Computer Phone Sync Icon |
| computer-programming01-icon | `ComputerProgramming01Icon` | Computer Programming01 Icon |
| computer-programming02-icon | `ComputerProgramming02Icon` | Computer Programming02 Icon |
| computer-protection-icon | `ComputerProtectionIcon` | Computer Protection Icon |
| computer-remove-icon | `ComputerRemoveIcon` | Computer Remove Icon |
| computer-settings-icon | `ComputerSettingsIcon` | Computer Settings Icon |
| computer-video-call-icon | `ComputerVideoCallIcon` | Computer Video Call Icon |
| computer-video-icon | `ComputerVideoIcon` | Computer Video Icon |
| cone01-icon | `Cone01Icon` | Cone01 Icon |
| cone02-icon | `Cone02Icon` | Cone02 Icon |
| conference-icon | `ConferenceIcon` | Conference Icon |
| configuration01-icon | `Configuration01Icon` | Configuration01 Icon |
| configuration02-icon | `Configuration02Icon` | Configuration02 Icon |
| confused-icon | `ConfusedIcon` | Confused Icon |
| congruent-to-circle-icon | `CongruentToCircleIcon` | Congruent To Circle Icon |
| congruent-to-icon | `CongruentToIcon` | Congruent To Icon |
| congruent-to-square-icon | `CongruentToSquareIcon` | Congruent To Square Icon |
| connect-icon | `ConnectIcon` | Connect Icon |
| console-icon | `ConsoleIcon` | Console Icon |
| constellation-icon | `ConstellationIcon` | Constellation Icon |
| contact-book-icon | `ContactBookIcon` | Contact Book Icon |
| contact-icon | `ContactIcon` | Contact Icon |
| contact01-icon | `Contact01Icon` | Contact01 Icon |
| contact02-icon | `Contact02Icon` | Contact02 Icon |
| container-truck-icon | `ContainerTruckIcon` | Container Truck Icon |
| container-truck01-icon | `ContainerTruck01Icon` | Container Truck01 Icon |
| container-truck02-icon | `ContainerTruck02Icon` | Container Truck02 Icon |
| conversation-icon | `ConversationIcon` | Conversation Icon |
| cook-book-icon | `CookBookIcon` | Cook Book Icon |
| cookie-icon | `CookieIcon` | Cookie Icon |
| coordinate01-icon | `Coordinate01Icon` | Coordinate01 Icon |
| coordinate02-icon | `Coordinate02Icon` | Coordinate02 Icon |
| copy-link-icon | `CopyLinkIcon` | Copy Link Icon |
| copy01-icon | `Copy01Icon` | Copy01 Icon |
| copy02-icon | `Copy02Icon` | Copy02 Icon |
| copyright-icon | `CopyrightIcon` | Copyright Icon |
| corn-icon | `CornIcon` | Corn Icon |
| corporate-icon | `CorporateIcon` | Corporate Icon |
| cos-icon | `CosIcon` | Cos Icon |
| cosine01-icon | `Cosine01Icon` | Cosine01 Icon |
| cosine02-icon | `Cosine02Icon` | Cosine02 Icon |
| cottage-icon | `CottageIcon` | Cottage Icon |
| cotton-candy-icon | `CottonCandyIcon` | Cotton Candy Icon |
| coupon-percent-icon | `CouponPercentIcon` | Coupon Percent Icon |
| coupon01-icon | `Coupon01Icon` | Coupon01 Icon |
| coupon02-icon | `Coupon02Icon` | Coupon02 Icon |
| coupon03-icon | `Coupon03Icon` | Coupon03 Icon |
| course-icon | `CourseIcon` | Course Icon |
| court-house-icon | `CourtHouseIcon` | Court House Icon |
| court-law-icon | `CourtLawIcon` | Court Law Icon |
| covariate-icon | `CovariateIcon` | Covariate Icon |
| covid-info-icon | `CovidInfoIcon` | Covid Info Icon |
| cowboy-hat-icon | `CowboyHatIcon` | Cowboy Hat Icon |
| cpu-charge-icon | `CpuChargeIcon` | Cpu Charge Icon |
| cpu-icon | `CpuIcon` | Cpu Icon |
| cpu-settings-icon | `CpuSettingsIcon` | Cpu Settings Icon |
| crab-icon | `CrabIcon` | Crab Icon |
| crane-icon | `CraneIcon` | Crane Icon |
| crazy-icon | `CrazyIcon` | Crazy Icon |
| creative-market-icon | `CreativeMarketIcon` | Creative Market Icon |
| credit-card-accept-icon | `CreditCardAcceptIcon` | Credit Card Accept Icon |
| credit-card-add-icon | `CreditCardAddIcon` | Credit Card Add Icon |
| credit-card-change-icon | `CreditCardChangeIcon` | Credit Card Change Icon |
| credit-card-defrost-icon | `CreditCardDefrostIcon` | Credit Card Defrost Icon |
| credit-card-freeze-icon | `CreditCardFreezeIcon` | Credit Card Freeze Icon |
| credit-card-icon | `CreditCardIcon` | Credit Card Icon |
| credit-card-not-accept-icon | `CreditCardNotAcceptIcon` | Credit Card Not Accept Icon |
| credit-card-not-found-icon | `CreditCardNotFoundIcon` | Credit Card Not Found Icon |
| credit-card-pos-icon | `CreditCardPosIcon` | Credit Card Pos Icon |
| credit-card-validation-icon | `CreditCardValidationIcon` | Credit Card Validation Icon |
| cricket-bat-icon | `CricketBatIcon` | Cricket Bat Icon |
| cricket-helmet-icon | `CricketHelmetIcon` | Cricket Helmet Icon |
| croissant-icon | `CroissantIcon` | Croissant Icon |
| crop-icon | `CropIcon` | Crop Icon |
| crowdfunding-icon | `CrowdfundingIcon` | Crowdfunding Icon |
| crown-icon | `CrownIcon` | Crown Icon |
| crying-icon | `CryingIcon` | Crying Icon |
| csv01-icon | `Csv01Icon` | Csv01 Icon |
| csv02-icon | `Csv02Icon` | Csv02 Icon |
| cube-icon | `CubeIcon` | Cube Icon |
| cupcake01-icon | `Cupcake01Icon` | Cupcake01 Icon |
| cupcake02-icon | `Cupcake02Icon` | Cupcake02 Icon |
| cupcake03-icon | `Cupcake03Icon` | Cupcake03 Icon |
| curling-icon | `CurlingIcon` | Curling Icon |
| cursor-add-selection01-icon | `CursorAddSelection01Icon` | Cursor Add Selection01 Icon |
| cursor-add-selection02-icon | `CursorAddSelection02Icon` | Cursor Add Selection02 Icon |
| cursor-circle-selection01-icon | `CursorCircleSelection01Icon` | Cursor Circle Selection01 Icon |
| cursor-circle-selection02-icon | `CursorCircleSelection02Icon` | Cursor Circle Selection02 Icon |
| cursor-disabled01-icon | `CursorDisabled01Icon` | Cursor Disabled01 Icon |
| cursor-disabled02-icon | `CursorDisabled02Icon` | Cursor Disabled02 Icon |
| cursor-edit01-icon | `CursorEdit01Icon` | Cursor Edit01 Icon |
| cursor-edit02-icon | `CursorEdit02Icon` | Cursor Edit02 Icon |
| cursor-hold01-icon | `CursorHold01Icon` | Cursor Hold01 Icon |
| cursor-hold02-icon | `CursorHold02Icon` | Cursor Hold02 Icon |
| cursor-in-window-icon | `CursorInWindowIcon` | Cursor In Window Icon |
| cursor-info01-icon | `CursorInfo01Icon` | Cursor Info01 Icon |
| cursor-info02-icon | `CursorInfo02Icon` | Cursor Info02 Icon |
| cursor-loading01-icon | `CursorLoading01Icon` | Cursor Loading01 Icon |
| cursor-loading02-icon | `CursorLoading02Icon` | Cursor Loading02 Icon |
| cursor-magic-selection01-icon | `CursorMagicSelection01Icon` | Cursor Magic Selection01 Icon |
| cursor-magic-selection02-icon | `CursorMagicSelection02Icon` | Cursor Magic Selection02 Icon |
| cursor-move01-icon | `CursorMove01Icon` | Cursor Move01 Icon |
| cursor-move02-icon | `CursorMove02Icon` | Cursor Move02 Icon |
| cursor-pointer01-icon | `CursorPointer01Icon` | Cursor Pointer01 Icon |
| cursor-pointer02-icon | `CursorPointer02Icon` | Cursor Pointer02 Icon |
| cursor-progress01-icon | `CursorProgress01Icon` | Cursor Progress01 Icon |
| cursor-progress02-icon | `CursorProgress02Icon` | Cursor Progress02 Icon |
| cursor-progress03-icon | `CursorProgress03Icon` | Cursor Progress03 Icon |
| cursor-progress04-icon | `CursorProgress04Icon` | Cursor Progress04 Icon |
| cursor-rectangle-selection01-icon | `CursorRectangleSelection01Icon` | Cursor Rectangle Selection01 Icon |
| cursor-rectangle-selection02-icon | `CursorRectangleSelection02Icon` | Cursor Rectangle Selection02 Icon |
| cursor-remove-selection01-icon | `CursorRemoveSelection01Icon` | Cursor Remove Selection01 Icon |
| cursor-remove-selection02-icon | `CursorRemoveSelection02Icon` | Cursor Remove Selection02 Icon |
| cursor-text-icon | `CursorTextIcon` | Cursor Text Icon |
| cursor01-icon | `Cursor01Icon` | Cursor01 Icon |
| cursor02-icon | `Cursor02Icon` | Cursor02 Icon |
| curtains-icon | `CurtainsIcon` | Curtains Icon |
| curvy-left-direction-icon | `CurvyLeftDirectionIcon` | Curvy Left Direction Icon |
| curvy-left-right-direction-icon | `CurvyLeftRightDirectionIcon` | Curvy Left Right Direction Icon |
| curvy-right-direction-icon | `CurvyRightDirectionIcon` | Curvy Right Direction Icon |
| curvy-up-down-direction-icon | `CurvyUpDownDirectionIcon` | Curvy Up Down Direction Icon |
| customer-service-icon | `CustomerServiceIcon` | Customer Service Icon |
| customer-service01-icon | `CustomerService01Icon` | Customer Service01 Icon |
| customer-service02-icon | `CustomerService02Icon` | Customer Service02 Icon |
| customer-support-icon | `CustomerSupportIcon` | Customer Support Icon |
| customize-icon | `CustomizeIcon` | Customize Icon |
| cylinder01-icon | `Cylinder01Icon` | Cylinder01 Icon |
| cylinder02-icon | `Cylinder02Icon` | Cylinder02 Icon |
| cylinder03-icon | `Cylinder03Icon` | Cylinder03 Icon |
| cylinder04-icon | `Cylinder04Icon` | Cylinder04 Icon |
| danger-icon | `DangerIcon` | Danger Icon |
| dart-icon | `DartIcon` | Dart Icon |
| dashboard-browsing-icon | `DashboardBrowsingIcon` | Dashboard Browsing Icon |
| dashboard-circle-add-icon | `DashboardCircleAddIcon` | Dashboard Circle Add Icon |
| dashboard-circle-edit-icon | `DashboardCircleEditIcon` | Dashboard Circle Edit Icon |
| dashboard-circle-icon | `DashboardCircleIcon` | Dashboard Circle Icon |
| dashboard-circle-remove-icon | `DashboardCircleRemoveIcon` | Dashboard Circle Remove Icon |
| dashboard-circle-settings-icon | `DashboardCircleSettingsIcon` | Dashboard Circle Settings Icon |
| dashboard-speed01-icon | `DashboardSpeed01Icon` | Dashboard Speed01 Icon |
| dashboard-speed02-icon | `DashboardSpeed02Icon` | Dashboard Speed02 Icon |
| dashboard-square-add-icon | `DashboardSquareAddIcon` | Dashboard Square Add Icon |
| dashboard-square-edit-icon | `DashboardSquareEditIcon` | Dashboard Square Edit Icon |
| dashboard-square-remove-icon | `DashboardSquareRemoveIcon` | Dashboard Square Remove Icon |
| dashboard-square-setting-icon | `DashboardSquareSettingIcon` | Dashboard Square Setting Icon |
| dashboard-square01-icon | `DashboardSquare01Icon` | Dashboard Square01 Icon |
| dashboard-square02-icon | `DashboardSquare02Icon` | Dashboard Square02 Icon |
| dashboard-square03-icon | `DashboardSquare03Icon` | Dashboard Square03 Icon |
| dashed-line01-icon | `DashedLine01Icon` | Dashed Line01 Icon |
| dashed-line02-icon | `DashedLine02Icon` | Dashed Line02 Icon |
| data-recovery-icon | `DataRecoveryIcon` | Data Recovery Icon |
| database-add-icon | `DatabaseAddIcon` | Database Add Icon |
| database-export-icon | `DatabaseExportIcon` | Database Export Icon |
| database-icon | `DatabaseIcon` | Database Icon |
| database-import-icon | `DatabaseImportIcon` | Database Import Icon |
| database-locked-icon | `DatabaseLockedIcon` | Database Locked Icon |
| database-restore-icon | `DatabaseRestoreIcon` | Database Restore Icon |
| database-setting-icon | `DatabaseSettingIcon` | Database Setting Icon |
| database-sync-icon | `DatabaseSyncIcon` | Database Sync Icon |
| database-sync01-icon | `DatabaseSync01Icon` | Database Sync01 Icon |
| database01-icon | `Database01Icon` | Database01 Icon |
| database02-icon | `Database02Icon` | Database02 Icon |
| dates-icon | `DatesIcon` | Dates Icon |
| dead-icon | `DeadIcon` | Dead Icon |
| delete-put-back-icon | `DeletePutBackIcon` | Delete Put Back Icon |
| delete-throw-icon | `DeleteThrowIcon` | Delete Throw Icon |
| delete01-icon | `Delete01Icon` | Delete01 Icon |
| delete02-icon | `Delete02Icon` | Delete02 Icon |
| delete03-icon | `Delete03Icon` | Delete03 Icon |
| delete04-icon | `Delete04Icon` | Delete04 Icon |
| delivered-sent-icon | `DeliveredSentIcon` | Delivered Sent Icon |
| delivery-box01-icon | `DeliveryBox01Icon` | Delivery Box01 Icon |
| delivery-box02-icon | `DeliveryBox02Icon` | Delivery Box02 Icon |
| delivery-delay01-icon | `DeliveryDelay01Icon` | Delivery Delay01 Icon |
| delivery-delay02-icon | `DeliveryDelay02Icon` | Delivery Delay02 Icon |
| delivery-return01-icon | `DeliveryReturn01Icon` | Delivery Return01 Icon |
| delivery-return02-icon | `DeliveryReturn02Icon` | Delivery Return02 Icon |
| delivery-secure01-icon | `DeliverySecure01Icon` | Delivery Secure01 Icon |
| delivery-secure02-icon | `DeliverySecure02Icon` | Delivery Secure02 Icon |
| delivery-sent01-icon | `DeliverySent01Icon` | Delivery Sent01 Icon |
| delivery-sent02-icon | `DeliverySent02Icon` | Delivery Sent02 Icon |
| delivery-tracking01-icon | `DeliveryTracking01Icon` | Delivery Tracking01 Icon |
| delivery-tracking02-icon | `DeliveryTracking02Icon` | Delivery Tracking02 Icon |
| delivery-truck01-icon | `DeliveryTruck01Icon` | Delivery Truck01 Icon |
| delivery-truck02-icon | `DeliveryTruck02Icon` | Delivery Truck02 Icon |
| delivery-view01-icon | `DeliveryView01Icon` | Delivery View01 Icon |
| delivery-view02-icon | `DeliveryView02Icon` | Delivery View02 Icon |
| dental-braces-icon | `DentalBracesIcon` | Dental Braces Icon |
| dental-broken-tooth-icon | `DentalBrokenToothIcon` | Dental Broken Tooth Icon |
| dental-care-icon | `DentalCareIcon` | Dental Care Icon |
| dental-tooth-icon | `DentalToothIcon` | Dental Tooth Icon |
| departement-icon | `DepartementIcon` | Departement Icon |
| desert-icon | `DesertIcon` | Desert Icon |
| desk-icon | `DeskIcon` | Desk Icon |
| desk01-icon | `Desk01Icon` | Desk01 Icon |
| desk02-icon | `Desk02Icon` | Desk02 Icon |
| developer-icon | `DeveloperIcon` | Developer Icon |
| deviantart-icon | `DeviantartIcon` | Deviantart Icon |
| diagonal-scroll-point01-icon | `DiagonalScrollPoint01Icon` | Diagonal Scroll Point01 Icon |
| diagonal-scroll-point02-icon | `DiagonalScrollPoint02Icon` | Diagonal Scroll Point02 Icon |
| dialpad-circle01-icon | `DialpadCircle01Icon` | Dialpad Circle01 Icon |
| dialpad-circle02-icon | `DialpadCircle02Icon` | Dialpad Circle02 Icon |
| dialpad-square01-icon | `DialpadSquare01Icon` | Dialpad Square01 Icon |
| dialpad-square02-icon | `DialpadSquare02Icon` | Dialpad Square02 Icon |
| diameter-icon | `DiameterIcon` | Diameter Icon |
| diamond-icon | `DiamondIcon` | Diamond Icon |
| diamond01-icon | `Diamond01Icon` | Diamond01 Icon |
| diamond02-icon | `Diamond02Icon` | Diamond02 Icon |
| diaper-icon | `DiaperIcon` | Diaper Icon |
| dice-icon | `DiceIcon` | Dice Icon |
| digestion-icon | `DigestionIcon` | Digestion Icon |
| digg-icon | `DiggIcon` | Digg Icon |
| digital-clock-icon | `DigitalClockIcon` | Digital Clock Icon |
| dim-sum01-icon | `DimSum01Icon` | Dim Sum01 Icon |
| dim-sum02-icon | `DimSum02Icon` | Dim Sum02 Icon |
| dining-table-icon | `DiningTableIcon` | Dining Table Icon |
| diploma-icon | `DiplomaIcon` | Diploma Icon |
| direction-left01-icon | `DirectionLeft01Icon` | Direction Left01 Icon |
| direction-left02-icon | `DirectionLeft02Icon` | Direction Left02 Icon |
| direction-right01-icon | `DirectionRight01Icon` | Direction Right01 Icon |
| direction-right02-icon | `DirectionRight02Icon` | Direction Right02 Icon |
| directions01-icon | `Directions01Icon` | Directions01 Icon |
| directions02-icon | `Directions02Icon` | Directions02 Icon |
| disability01-icon | `Disability01Icon` | Disability01 Icon |
| disability02-icon | `Disability02Icon` | Disability02 Icon |
| discord-icon | `DiscordIcon` | Discord Icon |
| discount-icon | `DiscountIcon` | Discount Icon |
| discount-tag01-icon | `DiscountTag01Icon` | Discount Tag01 Icon |
| discount-tag02-icon | `DiscountTag02Icon` | Discount Tag02 Icon |
| discount01-icon | `Discount01Icon` | Discount01 Icon |
| discover-circle-icon | `DiscoverCircleIcon` | Discover Circle Icon |
| discover-square-icon | `DiscoverSquareIcon` | Discover Square Icon |
| dish-washer-icon | `DishWasherIcon` | Dish Washer Icon |
| dish01-icon | `Dish01Icon` | Dish01 Icon |
| dish02-icon | `Dish02Icon` | Dish02 Icon |
| displeased-icon | `DispleasedIcon` | Displeased Icon |
| distribute-horizontal-center-icon | `DistributeHorizontalCenterIcon` | Distribute Horizontal Center Icon |
| distribute-horizontal-left-icon | `DistributeHorizontalLeftIcon` | Distribute Horizontal Left Icon |
| distribute-horizontal-right-icon | `DistributeHorizontalRightIcon` | Distribute Horizontal Right Icon |
| distribute-vertical-bottom-icon | `DistributeVerticalBottomIcon` | Distribute Vertical Bottom Icon |
| distribute-vertical-center-icon | `DistributeVerticalCenterIcon` | Distribute Vertical Center Icon |
| distribute-vertical-top-icon | `DistributeVerticalTopIcon` | Distribute Vertical Top Icon |
| distribution-icon | `DistributionIcon` | Distribution Icon |
| divide-sign-circle-icon | `DivideSignCircleIcon` | Divide Sign Circle Icon |
| divide-sign-icon | `DivideSignIcon` | Divide Sign Icon |
| divide-sign-square-icon | `DivideSignSquareIcon` | Divide Sign Square Icon |
| dna-icon | `DnaIcon` | Dna Icon |
| dna01-icon | `Dna01Icon` | Dna01 Icon |
| do-not-touch01-icon | `DoNotTouch01Icon` | Do Not Touch01 Icon |
| do-not-touch02-icon | `DoNotTouch02Icon` | Do Not Touch02 Icon |
| doc01-icon | `Doc01Icon` | Doc01 Icon |
| doc02-icon | `Doc02Icon` | Doc02 Icon |
| doctor01-icon | `Doctor01Icon` | Doctor01 Icon |
| doctor02-icon | `Doctor02Icon` | Doctor02 Icon |
| doctor03-icon | `Doctor03Icon` | Doctor03 Icon |
| document-attachment-icon | `DocumentAttachmentIcon` | Document Attachment Icon |
| document-code-icon | `DocumentCodeIcon` | Document Code Icon |
| document-validation-icon | `DocumentValidationIcon` | Document Validation Icon |
| dollar-circle-icon | `DollarCircleIcon` | Dollar Circle Icon |
| dollar-receive01-icon | `DollarReceive01Icon` | Dollar Receive01 Icon |
| dollar-receive02-icon | `DollarReceive02Icon` | Dollar Receive02 Icon |
| dollar-send01-icon | `DollarSend01Icon` | Dollar Send01 Icon |
| dollar-send02-icon | `DollarSend02Icon` | Dollar Send02 Icon |
| dollar-square-icon | `DollarSquareIcon` | Dollar Square Icon |
| dollar01-icon | `Dollar01Icon` | Dollar01 Icon |
| dollar02-icon | `Dollar02Icon` | Dollar02 Icon |
| dome-icon | `DomeIcon` | Dome Icon |
| domino-icon | `DominoIcon` | Domino Icon |
| door-icon | `DoorIcon` | Door Icon |
| door-lock-icon | `DoorLockIcon` | Door Lock Icon |
| door01-icon | `Door01Icon` | Door01 Icon |
| door02-icon | `Door02Icon` | Door02 Icon |
| doughnut-icon | `DoughnutIcon` | Doughnut Icon |
| download-circle01-icon | `DownloadCircle01Icon` | Download Circle01 Icon |
| download-circle02-icon | `DownloadCircle02Icon` | Download Circle02 Icon |
| download-square01-icon | `DownloadSquare01Icon` | Download Square01 Icon |
| download-square02-icon | `DownloadSquare02Icon` | Download Square02 Icon |
| download01-icon | `Download01Icon` | Download01 Icon |
| download02-icon | `Download02Icon` | Download02 Icon |
| download03-icon | `Download03Icon` | Download03 Icon |
| download04-icon | `Download04Icon` | Download04 Icon |
| download05-icon | `Download05Icon` | Download05 Icon |
| drag-drop-horizontal-icon | `DragDropHorizontalIcon` | Drag Drop Horizontal Icon |
| drag-drop-icon | `DragDropIcon` | Drag Drop Icon |
| drag-drop-vertical-icon | `DragDropVerticalIcon` | Drag Drop Vertical Icon |
| drag-left01-icon | `DragLeft01Icon` | Drag Left01 Icon |
| drag-left02-icon | `DragLeft02Icon` | Drag Left02 Icon |
| drag-left03-icon | `DragLeft03Icon` | Drag Left03 Icon |
| drag-left04-icon | `DragLeft04Icon` | Drag Left04 Icon |
| drag-right01-icon | `DragRight01Icon` | Drag Right01 Icon |
| drag-right02-icon | `DragRight02Icon` | Drag Right02 Icon |
| drag-right03-icon | `DragRight03Icon` | Drag Right03 Icon |
| drag-right04-icon | `DragRight04Icon` | Drag Right04 Icon |
| drag01-icon | `Drag01Icon` | Drag01 Icon |
| drag02-icon | `Drag02Icon` | Drag02 Icon |
| drag03-icon | `Drag03Icon` | Drag03 Icon |
| drag04-icon | `Drag04Icon` | Drag04 Icon |
| drawing-compass-icon | `DrawingCompassIcon` | Drawing Compass Icon |
| drawing-mode-icon | `DrawingModeIcon` | Drawing Mode Icon |
| dress01-icon | `Dress01Icon` | Dress01 Icon |
| dress02-icon | `Dress02Icon` | Dress02 Icon |
| dress03-icon | `Dress03Icon` | Dress03 Icon |
| dress04-icon | `Dress04Icon` | Dress04 Icon |
| dress05-icon | `Dress05Icon` | Dress05 Icon |
| dress06-icon | `Dress06Icon` | Dress06 Icon |
| dress07-icon | `Dress07Icon` | Dress07 Icon |
| dressing-table01-icon | `DressingTable01Icon` | Dressing Table01 Icon |
| dressing-table02-icon | `DressingTable02Icon` | Dressing Table02 Icon |
| dressing-table03-icon | `DressingTable03Icon` | Dressing Table03 Icon |
| dribbble-icon | `DribbbleIcon` | Dribbble Icon |
| drink-icon | `DrinkIcon` | Drink Icon |
| drone-icon | `DroneIcon` | Drone Icon |
| drooling-icon | `DroolingIcon` | Drooling Icon |
| dropbox-icon | `DropboxIcon` | Dropbox Icon |
| droplet-icon | `DropletIcon` | Droplet Icon |
| dropper-icon | `DropperIcon` | Dropper Icon |
| ds3-tool-icon | `Ds3ToolIcon` | Ds3 Tool Icon |
| dua-icon | `DuaIcon` | Dua Icon |
| dumbbell01-icon | `Dumbbell01Icon` | Dumbbell01 Icon |
| dumbbell02-icon | `Dumbbell02Icon` | Dumbbell02 Icon |
| dumbbell03-icon | `Dumbbell03Icon` | Dumbbell03 Icon |
| ear-icon | `EarIcon` | Ear Icon |
| ear-rings01-icon | `EarRings01Icon` | Ear Rings01 Icon |
| ear-rings02-icon | `EarRings02Icon` | Ear Rings02 Icon |
| ear-rings03-icon | `EarRings03Icon` | Ear Rings03 Icon |
| earth-icon | `EarthIcon` | Earth Icon |
| ease-curve-control-points-icon | `EaseCurveControlPointsIcon` | Ease Curve Control Points Icon |
| ease-in-control-point-icon | `EaseInControlPointIcon` | Ease In Control Point Icon |
| ease-in-icon | `EaseInIcon` | Ease In Icon |
| ease-in-out-icon | `EaseInOutIcon` | Ease In Out Icon |
| ease-out-control-point-icon | `EaseOutControlPointIcon` | Ease Out Control Point Icon |
| ease-out-icon | `EaseOutIcon` | Ease Out Icon |
| eco-energy-icon | `EcoEnergyIcon` | Eco Energy Icon |
| eco-power-icon | `EcoPowerIcon` | Eco Power Icon |
| edge-style-icon | `EdgeStyleIcon` | Edge Style Icon |
| edit-off-icon | `EditOffIcon` | Edit Off Icon |
| edit-road-icon | `EditRoadIcon` | Edit Road Icon |
| edit-user02-icon | `EditUser02Icon` | Edit User02 Icon |
| edit01-icon | `Edit01Icon` | Edit01 Icon |
| edit02-icon | `Edit02Icon` | Edit02 Icon |
| eggs-icon | `EggsIcon` | Eggs Icon |
| eid-mubarak-icon | `EidMubarakIcon` | Eid Mubarak Icon |
| eiffel-tower-icon | `EiffelTowerIcon` | Eiffel Tower Icon |
| elearning-exchange-icon | `ElearningExchangeIcon` | Elearning Exchange Icon |
| electric-home01-icon | `ElectricHome01Icon` | Electric Home01 Icon |
| electric-home02-icon | `ElectricHome02Icon` | Electric Home02 Icon |
| electric-plugs-icon | `ElectricPlugsIcon` | Electric Plugs Icon |
| electric-tower01-icon | `ElectricTower01Icon` | Electric Tower01 Icon |
| electric-tower02-icon | `ElectricTower02Icon` | Electric Tower02 Icon |
| electric-wire-icon | `ElectricWireIcon` | Electric Wire Icon |
| ellipse-selection-icon | `EllipseSelectionIcon` | Ellipse Selection Icon |
| energy-ellipse-icon | `EnergyEllipseIcon` | Energy Ellipse Icon |
| energy-icon | `EnergyIcon` | Energy Icon |
| energy-rectangle-icon | `EnergyRectangleIcon` | Energy Rectangle Icon |
| entering-geo-fence-icon | `EnteringGeoFenceIcon` | Entering Geo Fence Icon |
| envato-icon | `EnvatoIcon` | Envato Icon |
| equal-sign-circle-icon | `EqualSignCircleIcon` | Equal Sign Circle Icon |
| equal-sign-icon | `EqualSignIcon` | Equal Sign Icon |
| equal-sign-square-icon | `EqualSignSquareIcon` | Equal Sign Square Icon |
| equipment-bench-press-icon | `EquipmentBenchPressIcon` | Equipment Bench Press Icon |
| equipment-chest-press-icon | `EquipmentChestPressIcon` | Equipment Chest Press Icon |
| equipment-gym01-icon | `EquipmentGym01Icon` | Equipment Gym01 Icon |
| equipment-gym02-icon | `EquipmentGym02Icon` | Equipment Gym02 Icon |
| equipment-gym03-icon | `EquipmentGym03Icon` | Equipment Gym03 Icon |
| equipment-weightlifting-icon | `EquipmentWeightliftingIcon` | Equipment Weightlifting Icon |
| eraser-add-icon | `EraserAddIcon` | Eraser Add Icon |
| eraser-auto-icon | `EraserAutoIcon` | Eraser Auto Icon |
| eraser-icon | `EraserIcon` | Eraser Icon |
| eraser01-icon | `Eraser01Icon` | Eraser01 Icon |
| estimate01-icon | `Estimate01Icon` | Estimate01 Icon |
| estimate02-icon | `Estimate02Icon` | Estimate02 Icon |
| ethereum-ellipse-icon | `EthereumEllipseIcon` | Ethereum Ellipse Icon |
| ethereum-icon | `EthereumIcon` | Ethereum Icon |
| ethereum-rectangle-icon | `EthereumRectangleIcon` | Ethereum Rectangle Icon |
| euro-circle-icon | `EuroCircleIcon` | Euro Circle Icon |
| euro-icon | `EuroIcon` | Euro Icon |
| euro-receive-icon | `EuroReceiveIcon` | Euro Receive Icon |
| euro-send-icon | `EuroSendIcon` | Euro Send Icon |
| euro-square-icon | `EuroSquareIcon` | Euro Square Icon |
| ev-charging-icon | `EvChargingIcon` | Ev Charging Icon |
| evil-icon | `EvilIcon` | Evil Icon |
| exchange01-icon | `Exchange01Icon` | Exchange01 Icon |
| exchange02-icon | `Exchange02Icon` | Exchange02 Icon |
| exchange03-icon | `Exchange03Icon` | Exchange03 Icon |
| expander-icon | `ExpanderIcon` | Expander Icon |
| external-drive-icon | `ExternalDriveIcon` | External Drive Icon |
| eye-icon | `EyeIcon` | Eye Icon |
| facebook01-icon | `Facebook01Icon` | Facebook01 Icon |
| facebook02-icon | `Facebook02Icon` | Facebook02 Icon |
| factory-icon | `FactoryIcon` | Factory Icon |
| factory01-icon | `Factory01Icon` | Factory01 Icon |
| factory02-icon | `Factory02Icon` | Factory02 Icon |
| fahrenheit-icon | `FahrenheitIcon` | Fahrenheit Icon |
| falling-star-icon | `FallingStarIcon` | Falling Star Icon |
| fast-wind-icon | `FastWindIcon` | Fast Wind Icon |
| favourite-circle-icon | `FavouriteCircleIcon` | Favourite Circle Icon |
| favourite-icon | `FavouriteIcon` | Favourite Icon |
| favourite-square-icon | `FavouriteSquareIcon` | Favourite Square Icon |
| fencing-icon | `FencingIcon` | Fencing Icon |
| fencing-mask-icon | `FencingMaskIcon` | Fencing Mask Icon |
| ferris-wheel-icon | `FerrisWheelIcon` | Ferris Wheel Icon |
| ferry-boat-icon | `FerryBoatIcon` | Ferry Boat Icon |
| figma-icon | `FigmaIcon` | Figma Icon |
| file-add-icon | `FileAddIcon` | File Add Icon |
| file-attachment-icon | `FileAttachmentIcon` | File Attachment Icon |
| file-audio-icon | `FileAudioIcon` | File Audio Icon |
| file-bitcoin-icon | `FileBitcoinIcon` | File Bitcoin Icon |
| file-block-icon | `FileBlockIcon` | File Block Icon |
| file-bookmark-icon | `FileBookmarkIcon` | File Bookmark Icon |
| file-cloud-icon | `FileCloudIcon` | File Cloud Icon |
| file-corrupt-icon | `FileCorruptIcon` | File Corrupt Icon |
| file-dollar-icon | `FileDollarIcon` | File Dollar Icon |
| file-download-icon | `FileDownloadIcon` | File Download Icon |
| file-edit-icon | `FileEditIcon` | File Edit Icon |
| file-euro-icon | `FileEuroIcon` | File Euro Icon |
| file-export-icon | `FileExportIcon` | File Export Icon |
| file-favourite-icon | `FileFavouriteIcon` | File Favourite Icon |
| file-import-icon | `FileImportIcon` | File Import Icon |
| file-link-icon | `FileLinkIcon` | File Link Icon |
| file-locked-icon | `FileLockedIcon` | File Locked Icon |
| file-management-icon | `FileManagementIcon` | File Management Icon |
| file-minus-icon | `FileMinusIcon` | File Minus Icon |
| file-music-icon | `FileMusicIcon` | File Music Icon |
| file-not-found-icon | `FileNotFoundIcon` | File Not Found Icon |
| file-paste-icon | `FilePasteIcon` | File Paste Icon |
| file-pin-icon | `FilePinIcon` | File Pin Icon |
| file-pound-icon | `FilePoundIcon` | File Pound Icon |
| file-remove-icon | `FileRemoveIcon` | File Remove Icon |
| file-script-icon | `FileScriptIcon` | File Script Icon |
| file-search-icon | `FileSearchIcon` | File Search Icon |
| file-security-icon | `FileSecurityIcon` | File Security Icon |
| file-shredder-icon | `FileShredderIcon` | File Shredder Icon |
| file-star-icon | `FileStarIcon` | File Star Icon |
| file-sync-icon | `FileSyncIcon` | File Sync Icon |
| file-unknown-icon | `FileUnknownIcon` | File Unknown Icon |
| file-unlocked-icon | `FileUnlockedIcon` | File Unlocked Icon |
| file-upload-icon | `FileUploadIcon` | File Upload Icon |
| file-validation-icon | `FileValidationIcon` | File Validation Icon |
| file-verified-icon | `FileVerifiedIcon` | File Verified Icon |
| file-video-icon | `FileVideoIcon` | File Video Icon |
| file-view-icon | `FileViewIcon` | File View Icon |
| file-yen-icon | `FileYenIcon` | File Yen Icon |
| file-zip-icon | `FileZipIcon` | File Zip Icon |
| file01-icon | `File01Icon` | File01 Icon |
| file02-icon | `File02Icon` | File02 Icon |
| film-roll01-icon | `FilmRoll01Icon` | Film Roll01 Icon |
| film-roll02-icon | `FilmRoll02Icon` | Film Roll02 Icon |
| film01-icon | `Film01Icon` | Film01 Icon |
| film02-icon | `Film02Icon` | Film02 Icon |
| filter-add-icon | `FilterAddIcon` | Filter Add Icon |
| filter-edit-icon | `FilterEditIcon` | Filter Edit Icon |
| filter-horizontal-icon | `FilterHorizontalIcon` | Filter Horizontal Icon |
| filter-icon | `FilterIcon` | Filter Icon |
| filter-mail-circle-icon | `FilterMailCircleIcon` | Filter Mail Circle Icon |
| filter-mail-square-icon | `FilterMailSquareIcon` | Filter Mail Square Icon |
| filter-remove-icon | `FilterRemoveIcon` | Filter Remove Icon |
| filter-reset-icon | `FilterResetIcon` | Filter Reset Icon |
| filter-vertical-icon | `FilterVerticalIcon` | Filter Vertical Icon |
| finger-print-add-icon | `FingerPrintAddIcon` | Finger Print Add Icon |
| finger-print-check-icon | `FingerPrintCheckIcon` | Finger Print Check Icon |
| finger-print-icon | `FingerPrintIcon` | Finger Print Icon |
| finger-print-minus-icon | `FingerPrintMinusIcon` | Finger Print Minus Icon |
| finger-print-remove-icon | `FingerPrintRemoveIcon` | Finger Print Remove Icon |
| finger-print-scan-icon | `FingerPrintScanIcon` | Finger Print Scan Icon |
| fins-icon | `FinsIcon` | Fins Icon |
| fire-icon | `FireIcon` | Fire Icon |
| fire-pit-icon | `FirePitIcon` | Fire Pit Icon |
| fire-security-icon | `FireSecurityIcon` | Fire Security Icon |
| firewall-icon | `FirewallIcon` | Firewall Icon |
| first-aid-kit-icon | `FirstAidKitIcon` | First Aid Kit Icon |
| first-bracket-circle-icon | `FirstBracketCircleIcon` | First Bracket Circle Icon |
| first-bracket-icon | `FirstBracketIcon` | First Bracket Icon |
| first-bracket-square-icon | `FirstBracketSquareIcon` | First Bracket Square Icon |
| first-brecket-circle-icon | `FirstBrecketCircleIcon` | First Brecket Circle Icon |
| first-brecket-icon | `FirstBrecketIcon` | First Brecket Icon |
| first-brecket-square-icon | `FirstBrecketSquareIcon` | First Brecket Square Icon |
| fish-food-icon | `FishFoodIcon` | Fish Food Icon |
| fiverr-icon | `FiverrIcon` | Fiverr Icon |
| flag01-icon | `Flag01Icon` | Flag01 Icon |
| flag02-icon | `Flag02Icon` | Flag02 Icon |
| flag03-icon | `Flag03Icon` | Flag03 Icon |
| flash-icon | `FlashIcon` | Flash Icon |
| flash-off-icon | `FlashOffIcon` | Flash Off Icon |
| flaticon-icon | `FlaticonIcon` | Flaticon Icon |
| flickr-icon | `FlickrIcon` | Flickr Icon |
| flim-slate-icon | `FlimSlateIcon` | Flim Slate Icon |
| flip-bottom-icon | `FlipBottomIcon` | Flip Bottom Icon |
| flip-horizontal-icon | `FlipHorizontalIcon` | Flip Horizontal Icon |
| flip-left-icon | `FlipLeftIcon` | Flip Left Icon |
| flip-phone-icon | `FlipPhoneIcon` | Flip Phone Icon |
| flip-right-icon | `FlipRightIcon` | Flip Right Icon |
| flip-top-icon | `FlipTopIcon` | Flip Top Icon |
| flip-vertical-icon | `FlipVerticalIcon` | Flip Vertical Icon |
| floor-plan-icon | `FloorPlanIcon` | Floor Plan Icon |
| floppy-disk-icon | `FloppyDiskIcon` | Floppy Disk Icon |
| flow-circle-icon | `FlowCircleIcon` | Flow Circle Icon |
| flow-connection-icon | `FlowConnectionIcon` | Flow Connection Icon |
| flow-icon | `FlowIcon` | Flow Icon |
| flow-square-icon | `FlowSquareIcon` | Flow Square Icon |
| flowchart01-icon | `Flowchart01Icon` | Flowchart01 Icon |
| flowchart02-icon | `Flowchart02Icon` | Flowchart02 Icon |
| flower-pot-icon | `FlowerPotIcon` | Flower Pot Icon |
| flushed-icon | `FlushedIcon` | Flushed Icon |
| focus-point-icon | `FocusPointIcon` | Focus Point Icon |
| folder-add-icon | `FolderAddIcon` | Folder Add Icon |
| folder-attachment-icon | `FolderAttachmentIcon` | Folder Attachment Icon |
| folder-audio-icon | `FolderAudioIcon` | Folder Audio Icon |
| folder-block-icon | `FolderBlockIcon` | Folder Block Icon |
| folder-check-icon | `FolderCheckIcon` | Folder Check Icon |
| folder-cloud-icon | `FolderCloudIcon` | Folder Cloud Icon |
| folder-details-icon | `FolderDetailsIcon` | Folder Details Icon |
| folder-details-reference-icon | `FolderDetailsReferenceIcon` | Folder Details Reference Icon |
| folder-download-icon | `FolderDownloadIcon` | Folder Download Icon |
| folder-edit-icon | `FolderEditIcon` | Folder Edit Icon |
| folder-favourite-icon | `FolderFavouriteIcon` | Folder Favourite Icon |
| folder-file-storage-icon | `FolderFileStorageIcon` | Folder File Storage Icon |
| folder-library-icon | `FolderLibraryIcon` | Folder Library Icon |
| folder-links-icon | `FolderLinksIcon` | Folder Links Icon |
| folder-locked-icon | `FolderLockedIcon` | Folder Locked Icon |
| folder-management-icon | `FolderManagementIcon` | Folder Management Icon |
| folder-minus-icon | `FolderMinusIcon` | Folder Minus Icon |
| folder-move-in-icon | `FolderMoveInIcon` | Folder Move In Icon |
| folder-move-to-icon | `FolderMoveToIcon` | Folder Move To Icon |
| folder-music-icon | `FolderMusicIcon` | Folder Music Icon |
| folder-off-icon | `FolderOffIcon` | Folder Off Icon |
| folder-open-icon | `FolderOpenIcon` | Folder Open Icon |
| folder-pin-icon | `FolderPinIcon` | Folder Pin Icon |
| folder-remove-icon | `FolderRemoveIcon` | Folder Remove Icon |
| folder-search-icon | `FolderSearchIcon` | Folder Search Icon |
| folder-security-icon | `FolderSecurityIcon` | Folder Security Icon |
| folder-shared01-icon | `FolderShared01Icon` | Folder Shared01 Icon |
| folder-shared02-icon | `FolderShared02Icon` | Folder Shared02 Icon |
| folder-shared03-icon | `FolderShared03Icon` | Folder Shared03 Icon |
| folder-sync-icon | `FolderSyncIcon` | Folder Sync Icon |
| folder-transfer-icon | `FolderTransferIcon` | Folder Transfer Icon |
| folder-unknown-icon | `FolderUnknownIcon` | Folder Unknown Icon |
| folder-unlocked-icon | `FolderUnlockedIcon` | Folder Unlocked Icon |
| folder-upload-icon | `FolderUploadIcon` | Folder Upload Icon |
| folder-video-icon | `FolderVideoIcon` | Folder Video Icon |
| folder-view-icon | `FolderViewIcon` | Folder View Icon |
| folder-zip-icon | `FolderZipIcon` | Folder Zip Icon |
| folder01-icon | `Folder01Icon` | Folder01 Icon |
| folder02-icon | `Folder02Icon` | Folder02 Icon |
| folder03-icon | `Folder03Icon` | Folder03 Icon |
| folders-icon | `FoldersIcon` | Folders Icon |
| football-icon | `FootballIcon` | Football Icon |
| football-pitch-icon | `FootballPitchIcon` | Football Pitch Icon |
| fork-icon | `ForkIcon` | Fork Icon |
| forrst-icon | `ForrstIcon` | Forrst Icon |
| fortress-icon | `FortressIcon` | Fortress Icon |
| forward01-icon | `Forward01Icon` | Forward01 Icon |
| forward02-icon | `Forward02Icon` | Forward02 Icon |
| four-finger02-icon | `FourFinger02Icon` | Four Finger02 Icon |
| four-finger03-icon | `FourFinger03Icon` | Four Finger03 Icon |
| four-k-icon | `FourKIcon` | Four K Icon |
| foursquare-icon | `FoursquareIcon` | Foursquare Icon |
| framer-icon | `FramerIcon` | Framer Icon |
| french-fries01-icon | `FrenchFries01Icon` | French Fries01 Icon |
| french-fries02-icon | `FrenchFries02Icon` | French Fries02 Icon |
| fridge-icon | `FridgeIcon` | Fridge Icon |
| fry-icon | `FryIcon` | Fry Icon |
| fuel-icon | `FuelIcon` | Fuel Icon |
| fuel-station-icon | `FuelStationIcon` | Fuel Station Icon |
| fuel02-icon | `Fuel02Icon` | Fuel02 Icon |
| function-circle-icon | `FunctionCircleIcon` | Function Circle Icon |
| function-icon | `FunctionIcon` | Function Icon |
| function-of-x-icon | `FunctionOfXIcon` | Function Of X Icon |
| function-square-icon | `FunctionSquareIcon` | Function Square Icon |
| galaxy-icon | `GalaxyIcon` | Galaxy Icon |
| game-controller01-icon | `GameController01Icon` | Game Controller01 Icon |
| game-controller02-icon | `GameController02Icon` | Game Controller02 Icon |
| game-controller03-icon | `GameController03Icon` | Game Controller03 Icon |
| game-icon | `GameIcon` | Game Icon |
| gameboy-icon | `GameboyIcon` | Gameboy Icon |
| garage-icon | `GarageIcon` | Garage Icon |
| garbage-truck-icon | `GarbageTruckIcon` | Garbage Truck Icon |
| gas-pipe-icon | `GasPipeIcon` | Gas Pipe Icon |
| gas-stove-icon | `GasStoveIcon` | Gas Stove Icon |
| gem-icon | `GemIcon` | Gem Icon |
| geology-crust-icon | `GeologyCrustIcon` | Geology Crust Icon |
| geometric-shapes01-icon | `GeometricShapes01Icon` | Geometric Shapes01 Icon |
| geometric-shapes02-icon | `GeometricShapes02Icon` | Geometric Shapes02 Icon |
| gibbous-moon-icon | `GibbousMoonIcon` | Gibbous Moon Icon |
| gif01-icon | `Gif01Icon` | Gif01 Icon |
| gif02-icon | `Gif02Icon` | Gif02 Icon |
| gift-card-icon | `GiftCardIcon` | Gift Card Icon |
| gift-icon | `GiftIcon` | Gift Icon |
| git-branch-icon | `GitBranchIcon` | Git Branch Icon |
| git-commit-icon | `GitCommitIcon` | Git Commit Icon |
| git-compare-icon | `GitCompareIcon` | Git Compare Icon |
| git-fork-icon | `GitForkIcon` | Git Fork Icon |
| git-merge-icon | `GitMergeIcon` | Git Merge Icon |
| git-pull-request-closed-icon | `GitPullRequestClosedIcon` | Git Pull Request Closed Icon |
| git-pull-request-draft-icon | `GitPullRequestDraftIcon` | Git Pull Request Draft Icon |
| git-pull-request-icon | `GitPullRequestIcon` | Git Pull Request Icon |
| github-icon | `GithubIcon` | Github Icon |
| github01-icon | `Github01Icon` | Github01 Icon |
| gitlab-icon | `GitlabIcon` | Gitlab Icon |
| give-blood-icon | `GiveBloodIcon` | Give Blood Icon |
| give-pill-icon | `GivePillIcon` | Give Pill Icon |
| glasses-icon | `GlassesIcon` | Glasses Icon |
| global-editing-icon | `GlobalEditingIcon` | Global Editing Icon |
| global-education-icon | `GlobalEducationIcon` | Global Education Icon |
| global-icon | `GlobalIcon` | Global Icon |
| global-refresh-icon | `GlobalRefreshIcon` | Global Refresh Icon |
| global-search-icon | `GlobalSearchIcon` | Global Search Icon |
| globe-icon | `GlobeIcon` | Globe Icon |
| globe02-icon | `Globe02Icon` | Globe02 Icon |
| glove-icon | `GloveIcon` | Glove Icon |
| go-backward10-sec-icon | `GoBackward10SecIcon` | Go Backward10 Sec Icon |
| go-backward15-sec-icon | `GoBackward15SecIcon` | Go Backward15 Sec Icon |
| go-backward30-sec-icon | `GoBackward30SecIcon` | Go Backward30 Sec Icon |
| go-backward5-sec-icon | `GoBackward5SecIcon` | Go Backward5 Sec Icon |
| go-backward60-sec-icon | `GoBackward60SecIcon` | Go Backward60 Sec Icon |
| go-forward10-sec-icon | `GoForward10SecIcon` | Go Forward10 Sec Icon |
| go-forward15-sec-icon | `GoForward15SecIcon` | Go Forward15 Sec Icon |
| go-forward30-sec-icon | `GoForward30SecIcon` | Go Forward30 Sec Icon |
| go-forward5-sec-icon | `GoForward5SecIcon` | Go Forward5 Sec Icon |
| go-forward60-sec-icon | `GoForward60SecIcon` | Go Forward60 Sec Icon |
| gold-icon | `GoldIcon` | Gold Icon |
| gold-ingots-icon | `GoldIngotsIcon` | Gold Ingots Icon |
| golf-ball-icon | `GolfBallIcon` | Golf Ball Icon |
| golf-bat-icon | `GolfBatIcon` | Golf Bat Icon |
| golf-cart-icon | `GolfCartIcon` | Golf Cart Icon |
| golf-hole-icon | `GolfHoleIcon` | Golf Hole Icon |
| google-doc-icon | `GoogleDocIcon` | Google Doc Icon |
| google-drive-icon | `GoogleDriveIcon` | Google Drive Icon |
| google-home-icon | `GoogleHomeIcon` | Google Home Icon |
| google-icon | `GoogleIcon` | Google Icon |
| google-maps-icon | `GoogleMapsIcon` | Google Maps Icon |
| google-sheet-icon | `GoogleSheetIcon` | Google Sheet Icon |
| gps-disconnected-icon | `GpsDisconnectedIcon` | Gps Disconnected Icon |
| gps-off01-icon | `GpsOff01Icon` | Gps Off01 Icon |
| gps-off02-icon | `GpsOff02Icon` | Gps Off02 Icon |
| gps-signal01-icon | `GpsSignal01Icon` | Gps Signal01 Icon |
| gps-signal02-icon | `GpsSignal02Icon` | Gps Signal02 Icon |
| gps01-icon | `Gps01Icon` | Gps01 Icon |
| gps02-icon | `Gps02Icon` | Gps02 Icon |
| graduate-female-icon | `GraduateFemaleIcon` | Graduate Female Icon |
| graduate-male-icon | `GraduateMaleIcon` | Graduate Male Icon |
| graduation-scroll-icon | `GraduationScrollIcon` | Graduation Scroll Icon |
| grapes-icon | `GrapesIcon` | Grapes Icon |
| gravity-icon | `GravityIcon` | Gravity Icon |
| greater-than-circle-icon | `GreaterThanCircleIcon` | Greater Than Circle Icon |
| greater-than-icon | `GreaterThanIcon` | Greater Than Icon |
| greater-than-square-icon | `GreaterThanSquareIcon` | Greater Than Square Icon |
| greek-helmet-icon | `GreekHelmetIcon` | Greek Helmet Icon |
| green-house-icon | `GreenHouseIcon` | Green House Icon |
| grid-icon | `GridIcon` | Grid Icon |
| grid-off-icon | `GridOffIcon` | Grid Off Icon |
| grid-table-icon | `GridTableIcon` | Grid Table Icon |
| grid-view-icon | `GridViewIcon` | Grid View Icon |
| grimacing-icon | `GrimacingIcon` | Grimacing Icon |
| grinning-icon | `GrinningIcon` | Grinning Icon |
| grok-icon | `GrokIcon` | Grok Icon |
| group-items-icon | `GroupItemsIcon` | Group Items Icon |
| group-layers-icon | `GroupLayersIcon` | Group Layers Icon |
| guest-house-icon | `GuestHouseIcon` | Guest House Icon |
| gun-icon | `GunIcon` | Gun Icon |
| gymnastic-icon | `GymnasticIcon` | Gymnastic Icon |
| gymnastic-rings-icon | `GymnasticRingsIcon` | Gymnastic Rings Icon |
| hair-clips-icon | `HairClipsIcon` | Hair Clips Icon |
| hair-dryer-icon | `HairDryerIcon` | Hair Dryer Icon |
| haji-icon | `HajiIcon` | Haji Icon |
| halal-icon | `HalalIcon` | Halal Icon |
| hamburger01-icon | `Hamburger01Icon` | Hamburger01 Icon |
| hamburger02-icon | `Hamburger02Icon` | Hamburger02 Icon |
| hand-bag01-icon | `HandBag01Icon` | Hand Bag01 Icon |
| hand-bag02-icon | `HandBag02Icon` | Hand Bag02 Icon |
| hand-beater-icon | `HandBeaterIcon` | Hand Beater Icon |
| hand-grip-icon | `HandGripIcon` | Hand Grip Icon |
| hand-pointing-down01-icon | `HandPointingDown01Icon` | Hand Pointing Down01 Icon |
| hand-pointing-down02-icon | `HandPointingDown02Icon` | Hand Pointing Down02 Icon |
| hand-pointing-down03-icon | `HandPointingDown03Icon` | Hand Pointing Down03 Icon |
| hand-pointing-down04-icon | `HandPointingDown04Icon` | Hand Pointing Down04 Icon |
| hand-pointing-left01-icon | `HandPointingLeft01Icon` | Hand Pointing Left01 Icon |
| hand-pointing-left02-icon | `HandPointingLeft02Icon` | Hand Pointing Left02 Icon |
| hand-pointing-left03-icon | `HandPointingLeft03Icon` | Hand Pointing Left03 Icon |
| hand-pointing-left04-icon | `HandPointingLeft04Icon` | Hand Pointing Left04 Icon |
| hand-pointing-right01-icon | `HandPointingRight01Icon` | Hand Pointing Right01 Icon |
| hand-pointing-right02-icon | `HandPointingRight02Icon` | Hand Pointing Right02 Icon |
| hand-pointing-right03-icon | `HandPointingRight03Icon` | Hand Pointing Right03 Icon |
| hand-pointing-right04-icon | `HandPointingRight04Icon` | Hand Pointing Right04 Icon |
| hand-prayer-icon | `HandPrayerIcon` | Hand Prayer Icon |
| hand-sanitizer-icon | `HandSanitizerIcon` | Hand Sanitizer Icon |
| handcuffs-icon | `HandcuffsIcon` | Handcuffs Icon |
| hanger-icon | `HangerIcon` | Hanger Icon |
| hanging-clock-icon | `HangingClockIcon` | Hanging Clock Icon |
| hangout-icon | `HangoutIcon` | Hangout Icon |
| happy-icon | `HappyIcon` | Happy Icon |
| hard-drive-icon | `HardDriveIcon` | Hard Drive Icon |
| hdd-icon | `HddIcon` | Hdd Icon |
| hdr01-icon | `Hdr01Icon` | Hdr01 Icon |
| hdr02-icon | `Hdr02Icon` | Hdr02 Icon |
| heading-icon | `HeadingIcon` | Heading Icon |
| heading01-icon | `Heading01Icon` | Heading01 Icon |
| heading02-icon | `Heading02Icon` | Heading02 Icon |
| heading03-icon | `Heading03Icon` | Heading03 Icon |
| heading04-icon | `Heading04Icon` | Heading04 Icon |
| heading05-icon | `Heading05Icon` | Heading05 Icon |
| heading06-icon | `Heading06Icon` | Heading06 Icon |
| headphone-mute-icon | `HeadphoneMuteIcon` | Headphone Mute Icon |
| headphones-icon | `HeadphonesIcon` | Headphones Icon |
| headset-connected-icon | `HeadsetConnectedIcon` | Headset Connected Icon |
| headset-icon | `HeadsetIcon` | Headset Icon |
| headset-off-icon | `HeadsetOffIcon` | Headset Off Icon |
| healtcare-icon | `HealtcareIcon` | Healtcare Icon |
| health-icon | `HealthIcon` | Health Icon |
| heart-add-icon | `HeartAddIcon` | Heart Add Icon |
| heart-check-icon | `HeartCheckIcon` | Heart Check Icon |
| heart-remove-icon | `HeartRemoveIcon` | Heart Remove Icon |
| heartbreak-icon | `HeartbreakIcon` | Heartbreak Icon |
| helicopter-icon | `HelicopterIcon` | Helicopter Icon |
| help-circle-icon | `HelpCircleIcon` | Help Circle Icon |
| help-square-icon | `HelpSquareIcon` | Help Square Icon |
| hexagon-icon | `HexagonIcon` | Hexagon Icon |
| hexagon01-icon | `Hexagon01Icon` | Hexagon01 Icon |
| hierarchy-circle01-icon | `HierarchyCircle01Icon` | Hierarchy Circle01 Icon |
| hierarchy-circle02-icon | `HierarchyCircle02Icon` | Hierarchy Circle02 Icon |
| hierarchy-circle03-icon | `HierarchyCircle03Icon` | Hierarchy Circle03 Icon |
| hierarchy-files-icon | `HierarchyFilesIcon` | Hierarchy Files Icon |
| hierarchy-icon | `HierarchyIcon` | Hierarchy Icon |
| hierarchy-square01-icon | `HierarchySquare01Icon` | Hierarchy Square01 Icon |
| hierarchy-square02-icon | `HierarchySquare02Icon` | Hierarchy Square02 Icon |
| hierarchy-square03-icon | `HierarchySquare03Icon` | Hierarchy Square03 Icon |
| hierarchy-square04-icon | `HierarchySquare04Icon` | Hierarchy Square04 Icon |
| hierarchy-square05-icon | `HierarchySquare05Icon` | Hierarchy Square05 Icon |
| hierarchy-square06-icon | `HierarchySquare06Icon` | Hierarchy Square06 Icon |
| hierarchy-square07-icon | `HierarchySquare07Icon` | Hierarchy Square07 Icon |
| hierarchy-square08-icon | `HierarchySquare08Icon` | Hierarchy Square08 Icon |
| hierarchy-square10-icon | `HierarchySquare10Icon` | Hierarchy Square10 Icon |
| high-heels01-icon | `HighHeels01Icon` | High Heels01 Icon |
| high-heels02-icon | `HighHeels02Icon` | High Heels02 Icon |
| hijab-icon | `HijabIcon` | Hijab Icon |
| hockey-icon | `HockeyIcon` | Hockey Icon |
| hold-locked01-icon | `HoldLocked01Icon` | Hold Locked01 Icon |
| hold-locked02-icon | `HoldLocked02Icon` | Hold Locked02 Icon |
| hold-phone-icon | `HoldPhoneIcon` | Hold Phone Icon |
| hold01-icon | `Hold01Icon` | Hold01 Icon |
| hold02-icon | `Hold02Icon` | Hold02 Icon |
| hold03-icon | `Hold03Icon` | Hold03 Icon |
| hold04-icon | `Hold04Icon` | Hold04 Icon |
| hold05-icon | `Hold05Icon` | Hold05 Icon |
| hologram-icon | `HologramIcon` | Hologram Icon |
| home-wifi-icon | `HomeWifiIcon` | Home Wifi Icon |
| home01-icon | `Home01Icon` | Home01 Icon |
| home02-icon | `Home02Icon` | Home02 Icon |
| home03-icon | `Home03Icon` | Home03 Icon |
| home04-icon | `Home04Icon` | Home04 Icon |
| home05-icon | `Home05Icon` | Home05 Icon |
| home06-icon | `Home06Icon` | Home06 Icon |
| honey01-icon | `Honey01Icon` | Honey01 Icon |
| honey02-icon | `Honey02Icon` | Honey02 Icon |
| honor-icon | `HonorIcon` | Honor Icon |
| honour-star-icon | `HonourStarIcon` | Honour Star Icon |
| hoodie-icon | `HoodieIcon` | Hoodie Icon |
| horizonal-scroll-point-icon | `HorizonalScrollPointIcon` | Horizonal Scroll Point Icon |
| horizontal-resize-icon | `HorizontalResizeIcon` | Horizontal Resize Icon |
| hospital-bed01-icon | `HospitalBed01Icon` | Hospital Bed01 Icon |
| hospital-bed02-icon | `HospitalBed02Icon` | Hospital Bed02 Icon |
| hospital-location-icon | `HospitalLocationIcon` | Hospital Location Icon |
| hospital01-icon | `Hospital01Icon` | Hospital01 Icon |
| hospital02-icon | `Hospital02Icon` | Hospital02 Icon |
| hot-air-balloon-icon | `HotAirBalloonIcon` | Hot Air Balloon Icon |
| hot-price-icon | `HotPriceIcon` | Hot Price Icon |
| hot-tube-icon | `HotTubeIcon` | Hot Tube Icon |
| hotdog-icon | `HotdogIcon` | Hotdog Icon |
| hotel01-icon | `Hotel01Icon` | Hotel01 Icon |
| hotel02-icon | `Hotel02Icon` | Hotel02 Icon |
| hotspot-icon | `HotspotIcon` | Hotspot Icon |
| hotspot-offline-icon | `HotspotOfflineIcon` | Hotspot Offline Icon |
| hourglass-icon | `HourglassIcon` | Hourglass Icon |
| hourglass-off-icon | `HourglassOffIcon` | Hourglass Off Icon |
| house-solar-panel-icon | `HouseSolarPanelIcon` | House Solar Panel Icon |
| house01-icon | `House01Icon` | House01 Icon |
| house02-icon | `House02Icon` | House02 Icon |
| house03-icon | `House03Icon` | House03 Icon |
| house04-icon | `House04Icon` | House04 Icon |
| house05-icon | `House05Icon` | House05 Icon |
| html5-icon | `Html5Icon` | Html5 Icon |
| humidity-icon | `HumidityIcon` | Humidity Icon |
| hut-icon | `HutIcon` | Hut Icon |
| hydro-power-icon | `HydroPowerIcon` | Hydro Power Icon |
| hyperbole-icon | `HyperboleIcon` | Hyperbole Icon |
| ice-cream01-icon | `IceCream01Icon` | Ice Cream01 Icon |
| ice-cream02-icon | `IceCream02Icon` | Ice Cream02 Icon |
| ice-cream03-icon | `IceCream03Icon` | Ice Cream03 Icon |
| ice-cream04-icon | `IceCream04Icon` | Ice Cream04 Icon |
| ice-hockey-icon | `IceHockeyIcon` | Ice Hockey Icon |
| ice-skating-icon | `IceSkatingIcon` | Ice Skating Icon |
| ico-icon | `IcoIcon` | Ico Icon |
| iconjar-icon | `IconjarIcon` | Iconjar Icon |
| id-icon | `IdIcon` | Id Icon |
| id-not-verified-icon | `IdNotVerifiedIcon` | Id Not Verified Icon |
| id-verified-icon | `IdVerifiedIcon` | Id Verified Icon |
| idea-icon | `IdeaIcon` | Idea Icon |
| idea01-icon | `Idea01Icon` | Idea01 Icon |
| identification-icon | `IdentificationIcon` | Identification Icon |
| image-add01-icon | `ImageAdd01Icon` | Image Add01 Icon |
| image-add02-icon | `ImageAdd02Icon` | Image Add02 Icon |
| image-composition-icon | `ImageCompositionIcon` | Image Composition Icon |
| image-composition-oval-icon | `ImageCompositionOvalIcon` | Image Composition Oval Icon |
| image-crop-icon | `ImageCropIcon` | Image Crop Icon |
| image-delete01-icon | `ImageDelete01Icon` | Image Delete01 Icon |
| image-delete02-icon | `ImageDelete02Icon` | Image Delete02 Icon |
| image-done01-icon | `ImageDone01Icon` | Image Done01 Icon |
| image-done02-icon | `ImageDone02Icon` | Image Done02 Icon |
| image-download-icon | `ImageDownloadIcon` | Image Download Icon |
| image-download02-icon | `ImageDownload02Icon` | Image Download02 Icon |
| image-not-found01-icon | `ImageNotFound01Icon` | Image Not Found01 Icon |
| image-not-found02-icon | `ImageNotFound02Icon` | Image Not Found02 Icon |
| image-remove01-icon | `ImageRemove01Icon` | Image Remove01 Icon |
| image-remove02-icon | `ImageRemove02Icon` | Image Remove02 Icon |
| image-upload-icon | `ImageUploadIcon` | Image Upload Icon |
| image-upload01-icon | `ImageUpload01Icon` | Image Upload01 Icon |
| image01-icon | `Image01Icon` | Image01 Icon |
| image02-icon | `Image02Icon` | Image02 Icon |
| imo-icon | `ImoIcon` | Imo Icon |
| important-book-icon | `ImportantBookIcon` | Important Book Icon |
| in-love-icon | `InLoveIcon` | In Love Icon |
| inbox-check-icon | `InboxCheckIcon` | Inbox Check Icon |
| inbox-download-icon | `InboxDownloadIcon` | Inbox Download Icon |
| inbox-icon | `InboxIcon` | Inbox Icon |
| inbox-unread-icon | `InboxUnreadIcon` | Inbox Unread Icon |
| inbox-upload-icon | `InboxUploadIcon` | Inbox Upload Icon |
| incognito-icon | `IncognitoIcon` | Incognito Icon |
| india-gate-icon | `IndiaGateIcon` | India Gate Icon |
| inequality-circle01-icon | `InequalityCircle01Icon` | Inequality Circle01 Icon |
| inequality-circle02-icon | `InequalityCircle02Icon` | Inequality Circle02 Icon |
| inequality-square01-icon | `InequalitySquare01Icon` | Inequality Square01 Icon |
| inequality-square02-icon | `InequalitySquare02Icon` | Inequality Square02 Icon |
| inequality01-icon | `Inequality01Icon` | Inequality01 Icon |
| inequality02-icon | `Inequality02Icon` | Inequality02 Icon |
| infinity-circle-icon | `InfinityCircleIcon` | Infinity Circle Icon |
| infinity-square-icon | `InfinitySquareIcon` | Infinity Square Icon |
| infinity01-icon | `Infinity01Icon` | Infinity01 Icon |
| infinity02-icon | `Infinity02Icon` | Infinity02 Icon |
| information-circle-icon | `InformationCircleIcon` | Information Circle Icon |
| information-diamond-icon | `InformationDiamondIcon` | Information Diamond Icon |
| information-square-icon | `InformationSquareIcon` | Information Square Icon |
| injection-icon | `InjectionIcon` | Injection Icon |
| insert-bottom-image-icon | `InsertBottomImageIcon` | Insert Bottom Image Icon |
| insert-center-image-icon | `InsertCenterImageIcon` | Insert Center Image Icon |
| insert-pi-icon | `InsertPiIcon` | Insert Pi Icon |
| insert-top-image-icon | `InsertTopImageIcon` | Insert Top Image Icon |
| inspect-code-icon | `InspectCodeIcon` | Inspect Code Icon |
| instagram-icon | `InstagramIcon` | Instagram Icon |
| installing-updates01-icon | `InstallingUpdates01Icon` | Installing Updates01 Icon |
| installing-updates02-icon | `InstallingUpdates02Icon` | Installing Updates02 Icon |
| internet-antenna01-icon | `InternetAntenna01Icon` | Internet Antenna01 Icon |
| internet-antenna02-icon | `InternetAntenna02Icon` | Internet Antenna02 Icon |
| internet-antenna03-icon | `InternetAntenna03Icon` | Internet Antenna03 Icon |
| internet-antenna04-icon | `InternetAntenna04Icon` | Internet Antenna04 Icon |
| internet-icon | `InternetIcon` | Internet Icon |
| investigation-icon | `InvestigationIcon` | Investigation Icon |
| invoice-icon | `InvoiceIcon` | Invoice Icon |
| invoice01-icon | `Invoice01Icon` | Invoice01 Icon |
| invoice02-icon | `Invoice02Icon` | Invoice02 Icon |
| invoice03-icon | `Invoice03Icon` | Invoice03 Icon |
| invoice04-icon | `Invoice04Icon` | Invoice04 Icon |
| ipod-icon | `IpodIcon` | Ipod Icon |
| iris-scan-icon | `IrisScanIcon` | Iris Scan Icon |
| island-icon | `IslandIcon` | Island Icon |
| jar-icon | `JarIcon` | Jar Icon |
| java-icon | `JavaIcon` | Java Icon |
| java-script-icon | `JavaScriptIcon` | Java Script Icon |
| job-link-icon | `JobLinkIcon` | Job Link Icon |
| job-search-icon | `JobSearchIcon` | Job Search Icon |
| job-share-icon | `JobShareIcon` | Job Share Icon |
| jogger-pants-icon | `JoggerPantsIcon` | Jogger Pants Icon |
| join-bevel-icon | `JoinBevelIcon` | Join Bevel Icon |
| join-round-icon | `JoinRoundIcon` | Join Round Icon |
| join-straight-icon | `JoinStraightIcon` | Join Straight Icon |
| joker-icon | `JokerIcon` | Joker Icon |
| joystick01-icon | `Joystick01Icon` | Joystick01 Icon |
| joystick02-icon | `Joystick02Icon` | Joystick02 Icon |
| joystick03-icon | `Joystick03Icon` | Joystick03 Icon |
| joystick04-icon | `Joystick04Icon` | Joystick04 Icon |
| joystick05-icon | `Joystick05Icon` | Joystick05 Icon |
| jpg01-icon | `Jpg01Icon` | Jpg01 Icon |
| jpg02-icon | `Jpg02Icon` | Jpg02 Icon |
| jsx01-icon | `Jsx01Icon` | Jsx01 Icon |
| jsx02-icon | `Jsx02Icon` | Jsx02 Icon |
| jsx03-icon | `Jsx03Icon` | Jsx03 Icon |
| judge-icon | `JudgeIcon` | Judge Icon |
| jupiter-icon | `JupiterIcon` | Jupiter Icon |
| justice-scale01-icon | `JusticeScale01Icon` | Justice Scale01 Icon |
| justice-scale02-icon | `JusticeScale02Icon` | Justice Scale02 Icon |
| kaaba01-icon | `Kaaba01Icon` | Kaaba01 Icon |
| kaaba02-icon | `Kaaba02Icon` | Kaaba02 Icon |
| kayak-icon | `KayakIcon` | Kayak Icon |
| keffiyeh-icon | `KeffiyehIcon` | Keffiyeh Icon |
| kettle-icon | `KettleIcon` | Kettle Icon |
| kettle01-icon | `Kettle01Icon` | Kettle01 Icon |
| kettlebell-icon | `KettlebellIcon` | Kettlebell Icon |
| ketupat-icon | `KetupatIcon` | Ketupat Icon |
| keyboard-icon | `KeyboardIcon` | Keyboard Icon |
| keyframe-add-icon | `KeyframeAddIcon` | Keyframe Add Icon |
| keyframe-align-center-icon | `KeyframeAlignCenterIcon` | Keyframe Align Center Icon |
| keyframe-align-horizontal-icon | `KeyframeAlignHorizontalIcon` | Keyframe Align Horizontal Icon |
| keyframe-align-vertical-icon | `KeyframeAlignVerticalIcon` | Keyframe Align Vertical Icon |
| keyframe-bottom-icon | `KeyframeBottomIcon` | Keyframe Bottom Icon |
| keyframe-icon | `KeyframeIcon` | Keyframe Icon |
| keyframe-left-icon | `KeyframeLeftIcon` | Keyframe Left Icon |
| keyframe-remove-icon | `KeyframeRemoveIcon` | Keyframe Remove Icon |
| keyframe-right-icon | `KeyframeRightIcon` | Keyframe Right Icon |
| keyframe-top-icon | `KeyframeTopIcon` | Keyframe Top Icon |
| keyframes-double-add-icon | `KeyframesDoubleAddIcon` | Keyframes Double Add Icon |
| keyframes-double-icon | `KeyframesDoubleIcon` | Keyframes Double Icon |
| keyframes-double-remove-icon | `KeyframesDoubleRemoveIcon` | Keyframes Double Remove Icon |
| keyframes-multiple-add-icon | `KeyframesMultipleAddIcon` | Keyframes Multiple Add Icon |
| keyframes-multiple-icon | `KeyframesMultipleIcon` | Keyframes Multiple Icon |
| keyframes-multiple-remove-icon | `KeyframesMultipleRemoveIcon` | Keyframes Multiple Remove Icon |
| kickstarter01-icon | `Kickstarter01Icon` | Kickstarter01 Icon |
| kickstarter02-icon | `Kickstarter02Icon` | Kickstarter02 Icon |
| kid-icon | `KidIcon` | Kid Icon |
| kidneys-icon | `KidneysIcon` | Kidneys Icon |
| kissing-icon | `KissingIcon` | Kissing Icon |
| kitchen-utensils-icon | `KitchenUtensilsIcon` | Kitchen Utensils Icon |
| kite-icon | `KiteIcon` | Kite Icon |
| knife-bread-icon | `KnifeBreadIcon` | Knife Bread Icon |
| knife01-icon | `Knife01Icon` | Knife01 Icon |
| knife02-icon | `Knife02Icon` | Knife02 Icon |
| knight-shield-icon | `KnightShieldIcon` | Knight Shield Icon |
| knives-icon | `KnivesIcon` | Knives Icon |
| knowledge01-icon | `Knowledge01Icon` | Knowledge01 Icon |
| knowledge02-icon | `Knowledge02Icon` | Knowledge02 Icon |
| kurta-icon | `KurtaIcon` | Kurta Icon |
| kurta01-icon | `Kurta01Icon` | Kurta01 Icon |
| label-icon | `LabelIcon` | Label Icon |
| label-important-icon | `LabelImportantIcon` | Label Important Icon |
| labor-icon | `LaborIcon` | Labor Icon |
| labs-icon | `LabsIcon` | Labs Icon |
| lake-icon | `LakeIcon` | Lake Icon |
| lamp-icon | `LampIcon` | Lamp Icon |
| lamp01-icon | `Lamp01Icon` | Lamp01 Icon |
| lamp02-icon | `Lamp02Icon` | Lamp02 Icon |
| lamp03-icon | `Lamp03Icon` | Lamp03 Icon |
| lamp04-icon | `Lamp04Icon` | Lamp04 Icon |
| lamp05-icon | `Lamp05Icon` | Lamp05 Icon |
| language-circle-icon | `LanguageCircleIcon` | Language Circle Icon |
| language-skill-icon | `LanguageSkillIcon` | Language Skill Icon |
| language-square-icon | `LanguageSquareIcon` | Language Square Icon |
| lantern-icon | `LanternIcon` | Lantern Icon |
| laptop-add-icon | `LaptopAddIcon` | Laptop Add Icon |
| laptop-charging-icon | `LaptopChargingIcon` | Laptop Charging Icon |
| laptop-check-icon | `LaptopCheckIcon` | Laptop Check Icon |
| laptop-cloud-icon | `LaptopCloudIcon` | Laptop Cloud Icon |
| laptop-icon | `LaptopIcon` | Laptop Icon |
| laptop-issue-icon | `LaptopIssueIcon` | Laptop Issue Icon |
| laptop-performance-icon | `LaptopPerformanceIcon` | Laptop Performance Icon |
| laptop-phone-sync-icon | `LaptopPhoneSyncIcon` | Laptop Phone Sync Icon |
| laptop-programming-icon | `LaptopProgrammingIcon` | Laptop Programming Icon |
| laptop-remove-icon | `LaptopRemoveIcon` | Laptop Remove Icon |
| laptop-settings-icon | `LaptopSettingsIcon` | Laptop Settings Icon |
| laptop-video-icon | `LaptopVideoIcon` | Laptop Video Icon |
| lasso-tool01-icon | `LassoTool01Icon` | Lasso Tool01 Icon |
| lasso-tool02-icon | `LassoTool02Icon` | Lasso Tool02 Icon |
| last-fm-icon | `LastFmIcon` | Last Fm Icon |
| latitude-icon | `LatitudeIcon` | Latitude Icon |
| laughing-icon | `LaughingIcon` | Laughing Icon |
| layer-add-icon | `LayerAddIcon` | Layer Add Icon |
| layer-mask01-icon | `LayerMask01Icon` | Layer Mask01 Icon |
| layer-mask02-icon | `LayerMask02Icon` | Layer Mask02 Icon |
| layers-logo-icon | `LayersLogoIcon` | Layers Logo Icon |
| layers01-icon | `Layers01Icon` | Layers01 Icon |
| layers02-icon | `Layers02Icon` | Layers02 Icon |
| layout-bottom-icon | `LayoutBottomIcon` | Layout Bottom Icon |
| layout-grid-icon | `LayoutGridIcon` | Layout Grid Icon |
| layout-left-icon | `LayoutLeftIcon` | Layout Left Icon |
| layout-right-icon | `LayoutRightIcon` | Layout Right Icon |
| layout-table01-icon | `LayoutTable01Icon` | Layout Table01 Icon |
| layout-table02-icon | `LayoutTable02Icon` | Layout Table02 Icon |
| layout-top-icon | `LayoutTopIcon` | Layout Top Icon |
| layout01-icon | `Layout01Icon` | Layout01 Icon |
| layout02-icon | `Layout02Icon` | Layout02 Icon |
| layout03-icon | `Layout03Icon` | Layout03 Icon |
| layout04-icon | `Layout04Icon` | Layout04 Icon |
| layout05-icon | `Layout05Icon` | Layout05 Icon |
| layout06-icon | `Layout06Icon` | Layout06 Icon |
| layout07-icon | `Layout07Icon` | Layout07 Icon |
| layout2-column-icon | `Layout2ColumnIcon` | Layout2 Column Icon |
| layout2-row-icon | `Layout2RowIcon` | Layout2 Row Icon |
| layout3-column-icon | `Layout3ColumnIcon` | Layout3 Column Icon |
| layout3-row-icon | `Layout3RowIcon` | Layout3 Row Icon |
| leaving-geo-fence-icon | `LeavingGeoFenceIcon` | Leaving Geo Fence Icon |
| left-angle-icon | `LeftAngleIcon` | Left Angle Icon |
| left-to-right-block-quote-icon | `LeftToRightBlockQuoteIcon` | Left To Right Block Quote Icon |
| left-to-right-list-bullet-icon | `LeftToRightListBulletIcon` | Left To Right List Bullet Icon |
| left-to-right-list-dash-icon | `LeftToRightListDashIcon` | Left To Right List Dash Icon |
| left-to-right-list-number-icon | `LeftToRightListNumberIcon` | Left To Right List Number Icon |
| left-to-right-list-star-icon | `LeftToRightListStarIcon` | Left To Right List Star Icon |
| left-to-right-list-star01-icon | `LeftToRightListStar01Icon` | Left To Right List Star01 Icon |
| left-to-right-list-triangle-icon | `LeftToRightListTriangleIcon` | Left To Right List Triangle Icon |
| left-triangle-icon | `LeftTriangleIcon` | Left Triangle Icon |
| legal-document01-icon | `LegalDocument01Icon` | Legal Document01 Icon |
| legal-document02-icon | `LegalDocument02Icon` | Legal Document02 Icon |
| legal-hammer-icon | `LegalHammerIcon` | Legal Hammer Icon |
| legal01-icon | `Legal01Icon` | Legal01 Icon |
| legal02-icon | `Legal02Icon` | Legal02 Icon |
| less-than-circle-icon | `LessThanCircleIcon` | Less Than Circle Icon |
| less-than-icon | `LessThanIcon` | Less Than Icon |
| less-than-square-icon | `LessThanSquareIcon` | Less Than Square Icon |
| letter-spacing-icon | `LetterSpacingIcon` | Letter Spacing Icon |
| library-icon | `LibraryIcon` | Library Icon |
| license-draft-icon | `LicenseDraftIcon` | License Draft Icon |
| license-icon | `LicenseIcon` | License Icon |
| license-maintenance-icon | `LicenseMaintenanceIcon` | License Maintenance Icon |
| license-no-icon | `LicenseNoIcon` | License No Icon |
| license-pin-icon | `LicensePinIcon` | License Pin Icon |
| license-third-party-icon | `LicenseThirdPartyIcon` | License Third Party Icon |
| lift-truck-icon | `LiftTruckIcon` | Lift Truck Icon |
| lighthouse-icon | `LighthouseIcon` | Lighthouse Icon |
| limitation-icon | `LimitationIcon` | Limitation Icon |
| line-icon | `LineIcon` | Line Icon |
| liner-icon | `LinerIcon` | Liner Icon |
| link-backward-icon | `LinkBackwardIcon` | Link Backward Icon |
| link-circle-icon | `LinkCircleIcon` | Link Circle Icon |
| link-circle02-icon | `LinkCircle02Icon` | Link Circle02 Icon |
| link-forward-icon | `LinkForwardIcon` | Link Forward Icon |
| link-square01-icon | `LinkSquare01Icon` | Link Square01 Icon |
| link-square02-icon | `LinkSquare02Icon` | Link Square02 Icon |
| link01-icon | `Link01Icon` | Link01 Icon |
| link02-icon | `Link02Icon` | Link02 Icon |
| link03-icon | `Link03Icon` | Link03 Icon |
| link04-icon | `Link04Icon` | Link04 Icon |
| link05-icon | `Link05Icon` | Link05 Icon |
| link06-icon | `Link06Icon` | Link06 Icon |
| linkedin01-icon | `Linkedin01Icon` | Linkedin01 Icon |
| linkedin02-icon | `Linkedin02Icon` | Linkedin02 Icon |
| list-setting-icon | `ListSettingIcon` | List Setting Icon |
| list-view-icon | `ListViewIcon` | List View Icon |
| litecoin-icon | `LitecoinIcon` | Litecoin Icon |
| liver-icon | `LiverIcon` | Liver Icon |
| loading01-icon | `Loading01Icon` | Loading01 Icon |
| loading02-icon | `Loading02Icon` | Loading02 Icon |
| loading03-icon | `Loading03Icon` | Loading03 Icon |
| loading04-icon | `Loading04Icon` | Loading04 Icon |
| location-add01-icon | `LocationAdd01Icon` | Location Add01 Icon |
| location-add02-icon | `LocationAdd02Icon` | Location Add02 Icon |
| location-check01-icon | `LocationCheck01Icon` | Location Check01 Icon |
| location-check02-icon | `LocationCheck02Icon` | Location Check02 Icon |
| location-favourite01-icon | `LocationFavourite01Icon` | Location Favourite01 Icon |
| location-favourite02-icon | `LocationFavourite02Icon` | Location Favourite02 Icon |
| location-offline01-icon | `LocationOffline01Icon` | Location Offline01 Icon |
| location-offline02-icon | `LocationOffline02Icon` | Location Offline02 Icon |
| location-offline03-icon | `LocationOffline03Icon` | Location Offline03 Icon |
| location-offline04-icon | `LocationOffline04Icon` | Location Offline04 Icon |
| location-remove01-icon | `LocationRemove01Icon` | Location Remove01 Icon |
| location-remove02-icon | `LocationRemove02Icon` | Location Remove02 Icon |
| location-share01-icon | `LocationShare01Icon` | Location Share01 Icon |
| location-share02-icon | `LocationShare02Icon` | Location Share02 Icon |
| location-star01-icon | `LocationStar01Icon` | Location Star01 Icon |
| location-star02-icon | `LocationStar02Icon` | Location Star02 Icon |
| location-update01-icon | `LocationUpdate01Icon` | Location Update01 Icon |
| location-update02-icon | `LocationUpdate02Icon` | Location Update02 Icon |
| location-user01-icon | `LocationUser01Icon` | Location User01 Icon |
| location-user02-icon | `LocationUser02Icon` | Location User02 Icon |
| location-user03-icon | `LocationUser03Icon` | Location User03 Icon |
| location-user04-icon | `LocationUser04Icon` | Location User04 Icon |
| location01-icon | `Location01Icon` | Location01 Icon |
| location02-icon | `Location02Icon` | Location02 Icon |
| location03-icon | `Location03Icon` | Location03 Icon |
| location04-icon | `Location04Icon` | Location04 Icon |
| location05-icon | `Location05Icon` | Location05 Icon |
| location06-icon | `Location06Icon` | Location06 Icon |
| location07-icon | `Location07Icon` | Location07 Icon |
| location08-icon | `Location08Icon` | Location08 Icon |
| location09-icon | `Location09Icon` | Location09 Icon |
| location10-icon | `Location10Icon` | Location10 Icon |
| lock-computer-icon | `LockComputerIcon` | Lock Computer Icon |
| lock-icon | `LockIcon` | Lock Icon |
| lock-key-icon | `LockKeyIcon` | Lock Key Icon |
| lock-sync01-icon | `LockSync01Icon` | Lock Sync01 Icon |
| lock-sync02-icon | `LockSync02Icon` | Lock Sync02 Icon |
| locked-icon | `LockedIcon` | Locked Icon |
| locker-icon | `LockerIcon` | Locker Icon |
| locker01-icon | `Locker01Icon` | Locker01 Icon |
| login-circle01-icon | `LoginCircle01Icon` | Login Circle01 Icon |
| login-circle02-icon | `LoginCircle02Icon` | Login Circle02 Icon |
| login-square01-icon | `LoginSquare01Icon` | Login Square01 Icon |
| login-square02-icon | `LoginSquare02Icon` | Login Square02 Icon |
| login01-icon | `Login01Icon` | Login01 Icon |
| login02-icon | `Login02Icon` | Login02 Icon |
| login03-icon | `Login03Icon` | Login03 Icon |
| logout-circle01-icon | `LogoutCircle01Icon` | Logout Circle01 Icon |
| logout-circle02-icon | `LogoutCircle02Icon` | Logout Circle02 Icon |
| logout-square01-icon | `LogoutSquare01Icon` | Logout Square01 Icon |
| logout-square02-icon | `LogoutSquare02Icon` | Logout Square02 Icon |
| logout01-icon | `Logout01Icon` | Logout01 Icon |
| logout02-icon | `Logout02Icon` | Logout02 Icon |
| logout03-icon | `Logout03Icon` | Logout03 Icon |
| logout04-icon | `Logout04Icon` | Logout04 Icon |
| logout05-icon | `Logout05Icon` | Logout05 Icon |
| lollipop-icon | `LollipopIcon` | Lollipop Icon |
| long-sleeve-shirt-icon | `LongSleeveShirtIcon` | Long Sleeve Shirt Icon |
| longitude-icon | `LongitudeIcon` | Longitude Icon |
| look-bottom-icon | `LookBottomIcon` | Look Bottom Icon |
| look-left-icon | `LookLeftIcon` | Look Left Icon |
| look-right-icon | `LookRightIcon` | Look Right Icon |
| look-top-icon | `LookTopIcon` | Look Top Icon |
| loom-icon | `LoomIcon` | Loom Icon |
| lottiefiles-icon | `LottiefilesIcon` | Lottiefiles Icon |
| love-korean-finger-icon | `LoveKoreanFingerIcon` | Love Korean Finger Icon |
| loyalty-card-icon | `LoyaltyCardIcon` | Loyalty Card Icon |
| lungs-icon | `LungsIcon` | Lungs Icon |
| machine-robot-icon | `MachineRobotIcon` | Machine Robot Icon |
| magic-wand01-icon | `MagicWand01Icon` | Magic Wand01 Icon |
| magic-wand02-icon | `MagicWand02Icon` | Magic Wand02 Icon |
| magic-wand03-icon | `MagicWand03Icon` | Magic Wand03 Icon |
| magnet-icon | `MagnetIcon` | Magnet Icon |
| magnet01-icon | `Magnet01Icon` | Magnet01 Icon |
| magnet02-icon | `Magnet02Icon` | Magnet02 Icon |
| mail-account01-icon | `MailAccount01Icon` | Mail Account01 Icon |
| mail-account02-icon | `MailAccount02Icon` | Mail Account02 Icon |
| mail-add01-icon | `MailAdd01Icon` | Mail Add01 Icon |
| mail-add02-icon | `MailAdd02Icon` | Mail Add02 Icon |
| mail-at-sign01-icon | `MailAtSign01Icon` | Mail At Sign01 Icon |
| mail-at-sign02-icon | `MailAtSign02Icon` | Mail At Sign02 Icon |
| mail-block01-icon | `MailBlock01Icon` | Mail Block01 Icon |
| mail-block02-icon | `MailBlock02Icon` | Mail Block02 Icon |
| mail-download01-icon | `MailDownload01Icon` | Mail Download01 Icon |
| mail-download02-icon | `MailDownload02Icon` | Mail Download02 Icon |
| mail-edit01-icon | `MailEdit01Icon` | Mail Edit01 Icon |
| mail-edit02-icon | `MailEdit02Icon` | Mail Edit02 Icon |
| mail-lock01-icon | `MailLock01Icon` | Mail Lock01 Icon |
| mail-lock02-icon | `MailLock02Icon` | Mail Lock02 Icon |
| mail-love01-icon | `MailLove01Icon` | Mail Love01 Icon |
| mail-love02-icon | `MailLove02Icon` | Mail Love02 Icon |
| mail-minus01-icon | `MailMinus01Icon` | Mail Minus01 Icon |
| mail-minus02-icon | `MailMinus02Icon` | Mail Minus02 Icon |
| mail-open-icon | `MailOpenIcon` | Mail Open Icon |
| mail-open-love-icon | `MailOpenLoveIcon` | Mail Open Love Icon |
| mail-open01-icon | `MailOpen01Icon` | Mail Open01 Icon |
| mail-open02-icon | `MailOpen02Icon` | Mail Open02 Icon |
| mail-receive01-icon | `MailReceive01Icon` | Mail Receive01 Icon |
| mail-receive02-icon | `MailReceive02Icon` | Mail Receive02 Icon |
| mail-remove01-icon | `MailRemove01Icon` | Mail Remove01 Icon |
| mail-remove02-icon | `MailRemove02Icon` | Mail Remove02 Icon |
| mail-reply-all01-icon | `MailReplyAll01Icon` | Mail Reply All01 Icon |
| mail-reply-all02-icon | `MailReplyAll02Icon` | Mail Reply All02 Icon |
| mail-reply01-icon | `MailReply01Icon` | Mail Reply01 Icon |
| mail-reply02-icon | `MailReply02Icon` | Mail Reply02 Icon |
| mail-search01-icon | `MailSearch01Icon` | Mail Search01 Icon |
| mail-search02-icon | `MailSearch02Icon` | Mail Search02 Icon |
| mail-secure01-icon | `MailSecure01Icon` | Mail Secure01 Icon |
| mail-secure02-icon | `MailSecure02Icon` | Mail Secure02 Icon |
| mail-send01-icon | `MailSend01Icon` | Mail Send01 Icon |
| mail-send02-icon | `MailSend02Icon` | Mail Send02 Icon |
| mail-setting01-icon | `MailSetting01Icon` | Mail Setting01 Icon |
| mail-setting02-icon | `MailSetting02Icon` | Mail Setting02 Icon |
| mail-unlock01-icon | `MailUnlock01Icon` | Mail Unlock01 Icon |
| mail-unlock02-icon | `MailUnlock02Icon` | Mail Unlock02 Icon |
| mail-upload01-icon | `MailUpload01Icon` | Mail Upload01 Icon |
| mail-upload02-icon | `MailUpload02Icon` | Mail Upload02 Icon |
| mail-validation01-icon | `MailValidation01Icon` | Mail Validation01 Icon |
| mail-validation02-icon | `MailValidation02Icon` | Mail Validation02 Icon |
| mail-voice01-icon | `MailVoice01Icon` | Mail Voice01 Icon |
| mail-voice02-icon | `MailVoice02Icon` | Mail Voice02 Icon |
| mail01-icon | `Mail01Icon` | Mail01 Icon |
| mail02-icon | `Mail02Icon` | Mail02 Icon |
| mailbox-icon | `MailboxIcon` | Mailbox Icon |
| mailbox01-icon | `Mailbox01Icon` | Mailbox01 Icon |
| manager-icon | `ManagerIcon` | Manager Icon |
| map-pin-icon | `MapPinIcon` | Map Pin Icon |
| map-pinpoint01-icon | `MapPinpoint01Icon` | Map Pinpoint01 Icon |
| map-pinpoint02-icon | `MapPinpoint02Icon` | Map Pinpoint02 Icon |
| maping-icon | `MapingIcon` | Maping Icon |
| maps-circle01-icon | `MapsCircle01Icon` | Maps Circle01 Icon |
| maps-circle02-icon | `MapsCircle02Icon` | Maps Circle02 Icon |
| maps-editing-icon | `MapsEditingIcon` | Maps Editing Icon |
| maps-global01-icon | `MapsGlobal01Icon` | Maps Global01 Icon |
| maps-global02-icon | `MapsGlobal02Icon` | Maps Global02 Icon |
| maps-icon | `MapsIcon` | Maps Icon |
| maps-location01-icon | `MapsLocation01Icon` | Maps Location01 Icon |
| maps-location02-icon | `MapsLocation02Icon` | Maps Location02 Icon |
| maps-off-icon | `MapsOffIcon` | Maps Off Icon |
| maps-refresh-icon | `MapsRefreshIcon` | Maps Refresh Icon |
| maps-search-icon | `MapsSearchIcon` | Maps Search Icon |
| maps-square01-icon | `MapsSquare01Icon` | Maps Square01 Icon |
| maps-square02-icon | `MapsSquare02Icon` | Maps Square02 Icon |
| market-analysis-icon | `MarketAnalysisIcon` | Market Analysis Icon |
| marketing-icon | `MarketingIcon` | Marketing Icon |
| mask-icon | `MaskIcon` | Mask Icon |
| mask-love-icon | `MaskLoveIcon` | Mask Love Icon |
| master-card-icon | `MasterCardIcon` | Master Card Icon |
| matches-icon | `MatchesIcon` | Matches Icon |
| math-icon | `MathIcon` | Math Icon |
| matrix-icon | `MatrixIcon` | Matrix Icon |
| maximize-screen-icon | `MaximizeScreenIcon` | Maximize Screen Icon |
| maximize01-icon | `Maximize01Icon` | Maximize01 Icon |
| maximize02-icon | `Maximize02Icon` | Maximize02 Icon |
| maximize03-icon | `Maximize03Icon` | Maximize03 Icon |
| maximize04-icon | `Maximize04Icon` | Maximize04 Icon |
| mayan-pyramid-icon | `MayanPyramidIcon` | Mayan Pyramid Icon |
| maze-icon | `MazeIcon` | Maze Icon |
| medal-first-place-icon | `MedalFirstPlaceIcon` | Medal First Place Icon |
| medal-second-place-icon | `MedalSecondPlaceIcon` | Medal Second Place Icon |
| medal-third-place-icon | `MedalThirdPlaceIcon` | Medal Third Place Icon |
| medal01-icon | `Medal01Icon` | Medal01 Icon |
| medal02-icon | `Medal02Icon` | Medal02 Icon |
| medal03-icon | `Medal03Icon` | Medal03 Icon |
| medal04-icon | `Medal04Icon` | Medal04 Icon |
| medal05-icon | `Medal05Icon` | Medal05 Icon |
| medal06-icon | `Medal06Icon` | Medal06 Icon |
| medal07-icon | `Medal07Icon` | Medal07 Icon |
| medical-file-icon | `MedicalFileIcon` | Medical File Icon |
| medical-mask-icon | `MedicalMaskIcon` | Medical Mask Icon |
| medicine-bottle01-icon | `MedicineBottle01Icon` | Medicine Bottle01 Icon |
| medicine-bottle02-icon | `MedicineBottle02Icon` | Medicine Bottle02 Icon |
| medicine-syrup-icon | `MedicineSyrupIcon` | Medicine Syrup Icon |
| medicine01-icon | `Medicine01Icon` | Medicine01 Icon |
| medicine02-icon | `Medicine02Icon` | Medicine02 Icon |
| medium-icon | `MediumIcon` | Medium Icon |
| medium-square-icon | `MediumSquareIcon` | Medium Square Icon |
| meeting-room-icon | `MeetingRoomIcon` | Meeting Room Icon |
| megaphone01-icon | `Megaphone01Icon` | Megaphone01 Icon |
| megaphone02-icon | `Megaphone02Icon` | Megaphone02 Icon |
| meh-icon | `MehIcon` | Meh Icon |
| mentor-icon | `MentorIcon` | Mentor Icon |
| mentoring-icon | `MentoringIcon` | Mentoring Icon |
| menu-circle-icon | `MenuCircleIcon` | Menu Circle Icon |
| menu-square-icon | `MenuSquareIcon` | Menu Square Icon |
| menu01-icon | `Menu01Icon` | Menu01 Icon |
| menu02-icon | `Menu02Icon` | Menu02 Icon |
| menu03-icon | `Menu03Icon` | Menu03 Icon |
| menu04-icon | `Menu04Icon` | Menu04 Icon |
| menu05-icon | `Menu05Icon` | Menu05 Icon |
| menu06-icon | `Menu06Icon` | Menu06 Icon |
| menu07-icon | `Menu07Icon` | Menu07 Icon |
| menu08-icon | `Menu08Icon` | Menu08 Icon |
| menu09-icon | `Menu09Icon` | Menu09 Icon |
| menu10-icon | `Menu10Icon` | Menu10 Icon |
| menu11-icon | `Menu11Icon` | Menu11 Icon |
| message-add01-icon | `MessageAdd01Icon` | Message Add01 Icon |
| message-add02-icon | `MessageAdd02Icon` | Message Add02 Icon |
| message-blocked-icon | `MessageBlockedIcon` | Message Blocked Icon |
| message-cancel01-icon | `MessageCancel01Icon` | Message Cancel01 Icon |
| message-cancel02-icon | `MessageCancel02Icon` | Message Cancel02 Icon |
| message-delay01-icon | `MessageDelay01Icon` | Message Delay01 Icon |
| message-delay02-icon | `MessageDelay02Icon` | Message Delay02 Icon |
| message-done01-icon | `MessageDone01Icon` | Message Done01 Icon |
| message-done02-icon | `MessageDone02Icon` | Message Done02 Icon |
| message-download01-icon | `MessageDownload01Icon` | Message Download01 Icon |
| message-download02-icon | `MessageDownload02Icon` | Message Download02 Icon |
| message-edit01-icon | `MessageEdit01Icon` | Message Edit01 Icon |
| message-edit02-icon | `MessageEdit02Icon` | Message Edit02 Icon |
| message-favourite01-icon | `MessageFavourite01Icon` | Message Favourite01 Icon |
| message-favourite02-icon | `MessageFavourite02Icon` | Message Favourite02 Icon |
| message-incoming01-icon | `MessageIncoming01Icon` | Message Incoming01 Icon |
| message-incoming02-icon | `MessageIncoming02Icon` | Message Incoming02 Icon |
| message-lock01-icon | `MessageLock01Icon` | Message Lock01 Icon |
| message-lock02-icon | `MessageLock02Icon` | Message Lock02 Icon |
| message-multiple01-icon | `MessageMultiple01Icon` | Message Multiple01 Icon |
| message-multiple02-icon | `MessageMultiple02Icon` | Message Multiple02 Icon |
| message-notification01-icon | `MessageNotification01Icon` | Message Notification01 Icon |
| message-notification02-icon | `MessageNotification02Icon` | Message Notification02 Icon |
| message-outgoing01-icon | `MessageOutgoing01Icon` | Message Outgoing01 Icon |
| message-outgoing02-icon | `MessageOutgoing02Icon` | Message Outgoing02 Icon |
| message-preview01-icon | `MessagePreview01Icon` | Message Preview01 Icon |
| message-preview02-icon | `MessagePreview02Icon` | Message Preview02 Icon |
| message-programming-icon | `MessageProgrammingIcon` | Message Programming Icon |
| message-question-icon | `MessageQuestionIcon` | Message Question Icon |
| message-search01-icon | `MessageSearch01Icon` | Message Search01 Icon |
| message-search02-icon | `MessageSearch02Icon` | Message Search02 Icon |
| message-secure01-icon | `MessageSecure01Icon` | Message Secure01 Icon |
| message-secure02-icon | `MessageSecure02Icon` | Message Secure02 Icon |
| message-translate-icon | `MessageTranslateIcon` | Message Translate Icon |
| message-unlock01-icon | `MessageUnlock01Icon` | Message Unlock01 Icon |
| message-unlock02-icon | `MessageUnlock02Icon` | Message Unlock02 Icon |
| message-upload01-icon | `MessageUpload01Icon` | Message Upload01 Icon |
| message-upload02-icon | `MessageUpload02Icon` | Message Upload02 Icon |
| message-user01-icon | `MessageUser01Icon` | Message User01 Icon |
| message-user02-icon | `MessageUser02Icon` | Message User02 Icon |
| message01-icon | `Message01Icon` | Message01 Icon |
| message02-icon | `Message02Icon` | Message02 Icon |
| messenger-icon | `MessengerIcon` | Messenger Icon |
| meta-icon | `MetaIcon` | Meta Icon |
| metro-icon | `MetroIcon` | Metro Icon |
| mic-off01-icon | `MicOff01Icon` | Mic Off01 Icon |
| mic-off02-icon | `MicOff02Icon` | Mic Off02 Icon |
| mic01-icon | `Mic01Icon` | Mic01 Icon |
| mic02-icon | `Mic02Icon` | Mic02 Icon |
| microsoft-admin-icon | `MicrosoftAdminIcon` | Microsoft Admin Icon |
| microsoft-icon | `MicrosoftIcon` | Microsoft Icon |
| microwave-icon | `MicrowaveIcon` | Microwave Icon |
| milk-bottle-icon | `MilkBottleIcon` | Milk Bottle Icon |
| milk-carton-icon | `MilkCartonIcon` | Milk Carton Icon |
| milk-coconut-icon | `MilkCoconutIcon` | Milk Coconut Icon |
| milk-oat-icon | `MilkOatIcon` | Milk Oat Icon |
| minimize-screen-icon | `MinimizeScreenIcon` | Minimize Screen Icon |
| minimize01-icon | `Minimize01Icon` | Minimize01 Icon |
| minimize02-icon | `Minimize02Icon` | Minimize02 Icon |
| minimize03-icon | `Minimize03Icon` | Minimize03 Icon |
| minimize04-icon | `Minimize04Icon` | Minimize04 Icon |
| mining01-icon | `Mining01Icon` | Mining01 Icon |
| mining02-icon | `Mining02Icon` | Mining02 Icon |
| mining03-icon | `Mining03Icon` | Mining03 Icon |
| minus-plus-circle01-icon | `MinusPlusCircle01Icon` | Minus Plus Circle01 Icon |
| minus-plus-circle02-icon | `MinusPlusCircle02Icon` | Minus Plus Circle02 Icon |
| minus-plus-square01-icon | `MinusPlusSquare01Icon` | Minus Plus Square01 Icon |
| minus-plus-square02-icon | `MinusPlusSquare02Icon` | Minus Plus Square02 Icon |
| minus-plus01-icon | `MinusPlus01Icon` | Minus Plus01 Icon |
| minus-plus02-icon | `MinusPlus02Icon` | Minus Plus02 Icon |
| minus-sign-circle-icon | `MinusSignCircleIcon` | Minus Sign Circle Icon |
| minus-sign-icon | `MinusSignIcon` | Minus Sign Icon |
| minus-sign-square-icon | `MinusSignSquareIcon` | Minus Sign Square Icon |
| mirror-icon | `MirrorIcon` | Mirror Icon |
| mirroring-screen-icon | `MirroringScreenIcon` | Mirroring Screen Icon |
| mixer-icon | `MixerIcon` | Mixer Icon |
| mobile-navigator01-icon | `MobileNavigator01Icon` | Mobile Navigator01 Icon |
| mobile-navigator02-icon | `MobileNavigator02Icon` | Mobile Navigator02 Icon |
| mobile-programming01-icon | `MobileProgramming01Icon` | Mobile Programming01 Icon |
| mobile-programming02-icon | `MobileProgramming02Icon` | Mobile Programming02 Icon |
| mobile-protection-icon | `MobileProtectionIcon` | Mobile Protection Icon |
| mobile-security-icon | `MobileSecurityIcon` | Mobile Security Icon |
| mochi-icon | `MochiIcon` | Mochi Icon |
| modern-tv-four-k-icon | `ModernTvFourKIcon` | Modern Tv Four K Icon |
| modern-tv-icon | `ModernTvIcon` | Modern Tv Icon |
| modern-tv-issue-icon | `ModernTvIssueIcon` | Modern Tv Issue Icon |
| molecules-icon | `MoleculesIcon` | Molecules Icon |
| monas-icon | `MonasIcon` | Monas Icon |
| money-add01-icon | `MoneyAdd01Icon` | Money Add01 Icon |
| money-add02-icon | `MoneyAdd02Icon` | Money Add02 Icon |
| money-bag01-icon | `MoneyBag01Icon` | Money Bag01 Icon |
| money-bag02-icon | `MoneyBag02Icon` | Money Bag02 Icon |
| money-exchange01-icon | `MoneyExchange01Icon` | Money Exchange01 Icon |
| money-exchange02-icon | `MoneyExchange02Icon` | Money Exchange02 Icon |
| money-exchange03-icon | `MoneyExchange03Icon` | Money Exchange03 Icon |
| money-not-found01-icon | `MoneyNotFound01Icon` | Money Not Found01 Icon |
| money-not-found02-icon | `MoneyNotFound02Icon` | Money Not Found02 Icon |
| money-not-found03-icon | `MoneyNotFound03Icon` | Money Not Found03 Icon |
| money-not-found04-icon | `MoneyNotFound04Icon` | Money Not Found04 Icon |
| money-receive-circle-icon | `MoneyReceiveCircleIcon` | Money Receive Circle Icon |
| money-receive-flow01-icon | `MoneyReceiveFlow01Icon` | Money Receive Flow01 Icon |
| money-receive-flow02-icon | `MoneyReceiveFlow02Icon` | Money Receive Flow02 Icon |
| money-receive-square-icon | `MoneyReceiveSquareIcon` | Money Receive Square Icon |
| money-receive01-icon | `MoneyReceive01Icon` | Money Receive01 Icon |
| money-receive02-icon | `MoneyReceive02Icon` | Money Receive02 Icon |
| money-remove01-icon | `MoneyRemove01Icon` | Money Remove01 Icon |
| money-remove02-icon | `MoneyRemove02Icon` | Money Remove02 Icon |
| money-safe-icon | `MoneySafeIcon` | Money Safe Icon |
| money-security-icon | `MoneySecurityIcon` | Money Security Icon |
| money-send-circle-icon | `MoneySendCircleIcon` | Money Send Circle Icon |
| money-send-flow01-icon | `MoneySendFlow01Icon` | Money Send Flow01 Icon |
| money-send-flow02-icon | `MoneySendFlow02Icon` | Money Send Flow02 Icon |
| money-send-square-icon | `MoneySendSquareIcon` | Money Send Square Icon |
| money-send01-icon | `MoneySend01Icon` | Money Send01 Icon |
| money-send02-icon | `MoneySend02Icon` | Money Send02 Icon |
| money01-icon | `Money01Icon` | Money01 Icon |
| money02-icon | `Money02Icon` | Money02 Icon |
| money03-icon | `Money03Icon` | Money03 Icon |
| money04-icon | `Money04Icon` | Money04 Icon |
| monocle-icon | `MonocleIcon` | Monocle Icon |
| monocle01-icon | `Monocle01Icon` | Monocle01 Icon |
| monster-icon | `MonsterIcon` | Monster Icon |
| moon-angled-rain-zap-icon | `MoonAngledRainZapIcon` | Moon Angled Rain Zap Icon |
| moon-cloud-angled-rain-icon | `MoonCloudAngledRainIcon` | Moon Cloud Angled Rain Icon |
| moon-cloud-angled-zap-icon | `MoonCloudAngledZapIcon` | Moon Cloud Angled Zap Icon |
| moon-cloud-big-rain-icon | `MoonCloudBigRainIcon` | Moon Cloud Big Rain Icon |
| moon-cloud-fast-wind-icon | `MoonCloudFastWindIcon` | Moon Cloud Fast Wind Icon |
| moon-cloud-hailstone-icon | `MoonCloudHailstoneIcon` | Moon Cloud Hailstone Icon |
| moon-cloud-icon | `MoonCloudIcon` | Moon Cloud Icon |
| moon-cloud-little-rain-icon | `MoonCloudLittleRainIcon` | Moon Cloud Little Rain Icon |
| moon-cloud-little-snow-icon | `MoonCloudLittleSnowIcon` | Moon Cloud Little Snow Icon |
| moon-cloud-mid-rain-icon | `MoonCloudMidRainIcon` | Moon Cloud Mid Rain Icon |
| moon-cloud-mid-snow-icon | `MoonCloudMidSnowIcon` | Moon Cloud Mid Snow Icon |
| moon-cloud-slow-wind-icon | `MoonCloudSlowWindIcon` | Moon Cloud Slow Wind Icon |
| moon-cloud-snow-icon | `MoonCloudSnowIcon` | Moon Cloud Snow Icon |
| moon-eclipse-icon | `MoonEclipseIcon` | Moon Eclipse Icon |
| moon-fast-wind-icon | `MoonFastWindIcon` | Moon Fast Wind Icon |
| moon-icon | `MoonIcon` | Moon Icon |
| moon-landing-icon | `MoonLandingIcon` | Moon Landing Icon |
| moon-slow-wind-icon | `MoonSlowWindIcon` | Moon Slow Wind Icon |
| moon01-icon | `Moon01Icon` | Moon01 Icon |
| moon02-icon | `Moon02Icon` | Moon02 Icon |
| moonset-icon | `MoonsetIcon` | Moonset Icon |
| more-horizontal-circle01-icon | `MoreHorizontalCircle01Icon` | More Horizontal Circle01 Icon |
| more-horizontal-circle02-icon | `MoreHorizontalCircle02Icon` | More Horizontal Circle02 Icon |
| more-horizontal-icon | `MoreHorizontalIcon` | More Horizontal Icon |
| more-horizontal-square01-icon | `MoreHorizontalSquare01Icon` | More Horizontal Square01 Icon |
| more-horizontal-square02-icon | `MoreHorizontalSquare02Icon` | More Horizontal Square02 Icon |
| more-icon | `MoreIcon` | More Icon |
| more-or-less-circle-icon | `MoreOrLessCircleIcon` | More Or Less Circle Icon |
| more-or-less-icon | `MoreOrLessIcon` | More Or Less Icon |
| more-or-less-square-icon | `MoreOrLessSquareIcon` | More Or Less Square Icon |
| more-vertical-circle01-icon | `MoreVerticalCircle01Icon` | More Vertical Circle01 Icon |
| more-vertical-circle02-icon | `MoreVerticalCircle02Icon` | More Vertical Circle02 Icon |
| more-vertical-icon | `MoreVerticalIcon` | More Vertical Icon |
| more-vertical-square01-icon | `MoreVerticalSquare01Icon` | More Vertical Square01 Icon |
| more-vertical-square02-icon | `MoreVerticalSquare02Icon` | More Vertical Square02 Icon |
| more01-icon | `More01Icon` | More01 Icon |
| more02-icon | `More02Icon` | More02 Icon |
| more03-icon | `More03Icon` | More03 Icon |
| mortar-icon | `MortarIcon` | Mortar Icon |
| mortarboard01-icon | `Mortarboard01Icon` | Mortarboard01 Icon |
| mortarboard02-icon | `Mortarboard02Icon` | Mortarboard02 Icon |
| mosque-location-icon | `MosqueLocationIcon` | Mosque Location Icon |
| mosque01-icon | `Mosque01Icon` | Mosque01 Icon |
| mosque02-icon | `Mosque02Icon` | Mosque02 Icon |
| mosque03-icon | `Mosque03Icon` | Mosque03 Icon |
| mosque04-icon | `Mosque04Icon` | Mosque04 Icon |
| mosque05-icon | `Mosque05Icon` | Mosque05 Icon |
| motion01-icon | `Motion01Icon` | Motion01 Icon |
| motion02-icon | `Motion02Icon` | Motion02 Icon |
| motorbike01-icon | `Motorbike01Icon` | Motorbike01 Icon |
| motorbike02-icon | `Motorbike02Icon` | Motorbike02 Icon |
| mouse-left-click01-icon | `MouseLeftClick01Icon` | Mouse Left Click01 Icon |
| mouse-left-click02-icon | `MouseLeftClick02Icon` | Mouse Left Click02 Icon |
| mouse-left-click03-icon | `MouseLeftClick03Icon` | Mouse Left Click03 Icon |
| mouse-left-click04-icon | `MouseLeftClick04Icon` | Mouse Left Click04 Icon |
| mouse-left-click05-icon | `MouseLeftClick05Icon` | Mouse Left Click05 Icon |
| mouse-left-click06-icon | `MouseLeftClick06Icon` | Mouse Left Click06 Icon |
| mouse-right-click01-icon | `MouseRightClick01Icon` | Mouse Right Click01 Icon |
| mouse-right-click02-icon | `MouseRightClick02Icon` | Mouse Right Click02 Icon |
| mouse-right-click03-icon | `MouseRightClick03Icon` | Mouse Right Click03 Icon |
| mouse-right-click04-icon | `MouseRightClick04Icon` | Mouse Right Click04 Icon |
| mouse-right-click05-icon | `MouseRightClick05Icon` | Mouse Right Click05 Icon |
| mouse-right-click06-icon | `MouseRightClick06Icon` | Mouse Right Click06 Icon |
| mouse-scroll01-icon | `MouseScroll01Icon` | Mouse Scroll01 Icon |
| mouse-scroll02-icon | `MouseScroll02Icon` | Mouse Scroll02 Icon |
| mouse01-icon | `Mouse01Icon` | Mouse01 Icon |
| mouse02-icon | `Mouse02Icon` | Mouse02 Icon |
| mouse03-icon | `Mouse03Icon` | Mouse03 Icon |
| mouse04-icon | `Mouse04Icon` | Mouse04 Icon |
| mouse05-icon | `Mouse05Icon` | Mouse05 Icon |
| mouse06-icon | `Mouse06Icon` | Mouse06 Icon |
| mouse07-icon | `Mouse07Icon` | Mouse07 Icon |
| mouse08-icon | `Mouse08Icon` | Mouse08 Icon |
| mouse09-icon | `Mouse09Icon` | Mouse09 Icon |
| mouse10-icon | `Mouse10Icon` | Mouse10 Icon |
| mouse11-icon | `Mouse11Icon` | Mouse11 Icon |
| mouse12-icon | `Mouse12Icon` | Mouse12 Icon |
| mouse13-icon | `Mouse13Icon` | Mouse13 Icon |
| mouse14-icon | `Mouse14Icon` | Mouse14 Icon |
| mouse15-icon | `Mouse15Icon` | Mouse15 Icon |
| mouse16-icon | `Mouse16Icon` | Mouse16 Icon |
| mouse17-icon | `Mouse17Icon` | Mouse17 Icon |
| mouse18-icon | `Mouse18Icon` | Mouse18 Icon |
| mouse19-icon | `Mouse19Icon` | Mouse19 Icon |
| mouse20-icon | `Mouse20Icon` | Mouse20 Icon |
| mouse21-icon | `Mouse21Icon` | Mouse21 Icon |
| mouse22-icon | `Mouse22Icon` | Mouse22 Icon |
| mouse23-icon | `Mouse23Icon` | Mouse23 Icon |
| move-bottom-icon | `MoveBottomIcon` | Move Bottom Icon |
| move-icon | `MoveIcon` | Move Icon |
| move-left-icon | `MoveLeftIcon` | Move Left Icon |
| move-right-icon | `MoveRightIcon` | Move Right Icon |
| move-to-icon | `MoveToIcon` | Move To Icon |
| move-top-icon | `MoveTopIcon` | Move Top Icon |
| move01-icon | `Move01Icon` | Move01 Icon |
| move02-icon | `Move02Icon` | Move02 Icon |
| mp301-icon | `Mp301Icon` | Mp301 Icon |
| mp302-icon | `Mp302Icon` | Mp302 Icon |
| mp401-icon | `Mp401Icon` | Mp401 Icon |
| mp402-icon | `Mp402Icon` | Mp402 Icon |
| muhammad-icon | `MuhammadIcon` | Muhammad Icon |
| multiplication-sign-circle-icon | `MultiplicationSignCircleIcon` | Multiplication Sign Circle Icon |
| multiplication-sign-icon | `MultiplicationSignIcon` | Multiplication Sign Icon |
| multiplication-sign-square-icon | `MultiplicationSignSquareIcon` | Multiplication Sign Square Icon |
| mushroom-icon | `MushroomIcon` | Mushroom Icon |
| mushroom01-icon | `Mushroom01Icon` | Mushroom01 Icon |
| music-note-square01-icon | `MusicNoteSquare01Icon` | Music Note Square01 Icon |
| music-note-square02-icon | `MusicNoteSquare02Icon` | Music Note Square02 Icon |
| music-note01-icon | `MusicNote01Icon` | Music Note01 Icon |
| music-note02-icon | `MusicNote02Icon` | Music Note02 Icon |
| music-note03-icon | `MusicNote03Icon` | Music Note03 Icon |
| music-note04-icon | `MusicNote04Icon` | Music Note04 Icon |
| muslim-icon | `MuslimIcon` | Muslim Icon |
| mute-icon | `MuteIcon` | Mute Icon |
| mymind-icon | `MymindIcon` | Mymind Icon |
| n-th-root-circle-icon | `NThRootCircleIcon` | N Th Root Circle Icon |
| n-th-root-icon | `NThRootIcon` | N Th Root Icon |
| n-th-root-square-icon | `NThRootSquareIcon` | N Th Root Square Icon |
| nano-technology-icon | `NanoTechnologyIcon` | Nano Technology Icon |
| natural-food-icon | `NaturalFoodIcon` | Natural Food Icon |
| navigation01-icon | `Navigation01Icon` | Navigation01 Icon |
| navigation02-icon | `Navigation02Icon` | Navigation02 Icon |
| navigation03-icon | `Navigation03Icon` | Navigation03 Icon |
| navigation04-icon | `Navigation04Icon` | Navigation04 Icon |
| navigator01-icon | `Navigator01Icon` | Navigator01 Icon |
| navigator02-icon | `Navigator02Icon` | Navigator02 Icon |
| necklace-icon | `NecklaceIcon` | Necklace Icon |
| nerd-icon | `NerdIcon` | Nerd Icon |
| neutral-icon | `NeutralIcon` | Neutral Icon |
| new-job-icon | `NewJobIcon` | New Job Icon |
| new-office-icon | `NewOfficeIcon` | New Office Icon |
| new-releases-icon | `NewReleasesIcon` | New Releases Icon |
| new-twitter-ellipse-icon | `NewTwitterEllipseIcon` | New Twitter Ellipse Icon |
| new-twitter-icon | `NewTwitterIcon` | New Twitter Icon |
| new-twitter-rectangle-icon | `NewTwitterRectangleIcon` | New Twitter Rectangle Icon |
| news-icon | `NewsIcon` | News Icon |
| news01-icon | `News01Icon` | News01 Icon |
| next-icon | `NextIcon` | Next Icon |
| nike-icon | `NikeIcon` | Nike Icon |
| nintendo-icon | `NintendoIcon` | Nintendo Icon |
| nintendo-switch-icon | `NintendoSwitchIcon` | Nintendo Switch Icon |
| niqab-icon | `NiqabIcon` | Niqab Icon |
| no-internet-icon | `NoInternetIcon` | No Internet Icon |
| no-meeting-room-icon | `NoMeetingRoomIcon` | No Meeting Room Icon |
| node-add-icon | `NodeAddIcon` | Node Add Icon |
| node-edit-icon | `NodeEditIcon` | Node Edit Icon |
| node-move-down-icon | `NodeMoveDownIcon` | Node Move Down Icon |
| node-move-up-icon | `NodeMoveUpIcon` | Node Move Up Icon |
| node-remove-icon | `NodeRemoveIcon` | Node Remove Icon |
| noodles-icon | `NoodlesIcon` | Noodles Icon |
| nose-icon | `NoseIcon` | Nose Icon |
| not-equal-sign-circle-icon | `NotEqualSignCircleIcon` | Not Equal Sign Circle Icon |
| not-equal-sign-icon | `NotEqualSignIcon` | Not Equal Sign Icon |
| not-equal-sign-square-icon | `NotEqualSignSquareIcon` | Not Equal Sign Square Icon |
| note-add-icon | `NoteAddIcon` | Note Add Icon |
| note-done-icon | `NoteDoneIcon` | Note Done Icon |
| note-edit-icon | `NoteEditIcon` | Note Edit Icon |
| note-icon | `NoteIcon` | Note Icon |
| note-remove-icon | `NoteRemoveIcon` | Note Remove Icon |
| note01-icon | `Note01Icon` | Note01 Icon |
| note02-icon | `Note02Icon` | Note02 Icon |
| note03-icon | `Note03Icon` | Note03 Icon |
| note04-icon | `Note04Icon` | Note04 Icon |
| note05-icon | `Note05Icon` | Note05 Icon |
| notebook-icon | `NotebookIcon` | Notebook Icon |
| notebook01-icon | `Notebook01Icon` | Notebook01 Icon |
| notebook02-icon | `Notebook02Icon` | Notebook02 Icon |
| notification-block01-icon | `NotificationBlock01Icon` | Notification Block01 Icon |
| notification-block02-icon | `NotificationBlock02Icon` | Notification Block02 Icon |
| notification-block03-icon | `NotificationBlock03Icon` | Notification Block03 Icon |
| notification-bubble-icon | `NotificationBubbleIcon` | Notification Bubble Icon |
| notification-circle-icon | `NotificationCircleIcon` | Notification Circle Icon |
| notification-off01-icon | `NotificationOff01Icon` | Notification Off01 Icon |
| notification-off02-icon | `NotificationOff02Icon` | Notification Off02 Icon |
| notification-off03-icon | `NotificationOff03Icon` | Notification Off03 Icon |
| notification-snooze01-icon | `NotificationSnooze01Icon` | Notification Snooze01 Icon |
| notification-snooze02-icon | `NotificationSnooze02Icon` | Notification Snooze02 Icon |
| notification-snooze03-icon | `NotificationSnooze03Icon` | Notification Snooze03 Icon |
| notification-square-icon | `NotificationSquareIcon` | Notification Square Icon |
| notification01-icon | `Notification01Icon` | Notification01 Icon |
| notification02-icon | `Notification02Icon` | Notification02 Icon |
| notification03-icon | `Notification03Icon` | Notification03 Icon |
| notion01-icon | `Notion01Icon` | Notion01 Icon |
| notion02-icon | `Notion02Icon` | Notion02 Icon |
| npm-icon | `NpmIcon` | Npm Icon |
| nuclear-power-icon | `NuclearPowerIcon` | Nuclear Power Icon |
| nut-icon | `NutIcon` | Nut Icon |
| obtuse-icon | `ObtuseIcon` | Obtuse Icon |
| octagon-icon | `OctagonIcon` | Octagon Icon |
| octopus-icon | `OctopusIcon` | Octopus Icon |
| office-chair-icon | `OfficeChairIcon` | Office Chair Icon |
| office-icon | `OfficeIcon` | Office Icon |
| office365-icon | `Office365Icon` | Office365 Icon |
| oil-barrel-icon | `OilBarrelIcon` | Oil Barrel Icon |
| ok-finger-icon | `OkFingerIcon` | Ok Finger Icon |
| olympic-torch-icon | `OlympicTorchIcon` | Olympic Torch Icon |
| online-learning01-icon | `OnlineLearning01Icon` | Online Learning01 Icon |
| online-learning02-icon | `OnlineLearning02Icon` | Online Learning02 Icon |
| online-learning03-icon | `OnlineLearning03Icon` | Online Learning03 Icon |
| online-learning04-icon | `OnlineLearning04Icon` | Online Learning04 Icon |
| open-caption-icon | `OpenCaptionIcon` | Open Caption Icon |
| option-icon | `OptionIcon` | Option Icon |
| orange-icon | `OrangeIcon` | Orange Icon |
| orbit01-icon | `Orbit01Icon` | Orbit01 Icon |
| orbit02-icon | `Orbit02Icon` | Orbit02 Icon |
| organic-food-icon | `OrganicFoodIcon` | Organic Food Icon |
| orthogonal-edge-icon | `OrthogonalEdgeIcon` | Orthogonal Edge Icon |
| oval-icon | `OvalIcon` | Oval Icon |
| oven-icon | `OvenIcon` | Oven Icon |
| package-add-icon | `PackageAddIcon` | Package Add Icon |
| package-delivered-icon | `PackageDeliveredIcon` | Package Delivered Icon |
| package-icon | `PackageIcon` | Package Icon |
| package-moving-icon | `PackageMovingIcon` | Package Moving Icon |
| package-open-icon | `PackageOpenIcon` | Package Open Icon |
| package-out-of-stock-icon | `PackageOutOfStockIcon` | Package Out Of Stock Icon |
| package-process-icon | `PackageProcessIcon` | Package Process Icon |
| package-receive-icon | `PackageReceiveIcon` | Package Receive Icon |
| package-remove-icon | `PackageRemoveIcon` | Package Remove Icon |
| package-search-icon | `PackageSearchIcon` | Package Search Icon |
| package-sent-icon | `PackageSentIcon` | Package Sent Icon |
| pacman01-icon | `Pacman01Icon` | Pacman01 Icon |
| pacman02-icon | `Pacman02Icon` | Pacman02 Icon |
| paint-board-icon | `PaintBoardIcon` | Paint Board Icon |
| paint-brush01-icon | `PaintBrush01Icon` | Paint Brush01 Icon |
| paint-brush02-icon | `PaintBrush02Icon` | Paint Brush02 Icon |
| paint-brush03-icon | `PaintBrush03Icon` | Paint Brush03 Icon |
| paint-brush04-icon | `PaintBrush04Icon` | Paint Brush04 Icon |
| paint-bucket-icon | `PaintBucketIcon` | Paint Bucket Icon |
| pan01-icon | `Pan01Icon` | Pan01 Icon |
| pan02-icon | `Pan02Icon` | Pan02 Icon |
| pan03-icon | `Pan03Icon` | Pan03 Icon |
| parabola01-icon | `Parabola01Icon` | Parabola01 Icon |
| parabola02-icon | `Parabola02Icon` | Parabola02 Icon |
| parabola03-icon | `Parabola03Icon` | Parabola03 Icon |
| paragliding-icon | `ParaglidingIcon` | Paragliding Icon |
| paragraph-bullets-point01-icon | `ParagraphBulletsPoint01Icon` | Paragraph Bullets Point01 Icon |
| paragraph-bullets-point02-icon | `ParagraphBulletsPoint02Icon` | Paragraph Bullets Point02 Icon |
| paragraph-icon | `ParagraphIcon` | Paragraph Icon |
| paragraph-spacing-icon | `ParagraphSpacingIcon` | Paragraph Spacing Icon |
| parallelogram-icon | `ParallelogramIcon` | Parallelogram Icon |
| parking-area-circle-icon | `ParkingAreaCircleIcon` | Parking Area Circle Icon |
| parking-area-square-icon | `ParkingAreaSquareIcon` | Parking Area Square Icon |
| passport-expired-icon | `PassportExpiredIcon` | Passport Expired Icon |
| passport-icon | `PassportIcon` | Passport Icon |
| passport-valid-icon | `PassportValidIcon` | Passport Valid Icon |
| passport01-icon | `Passport01Icon` | Passport01 Icon |
| password-validation-icon | `PasswordValidationIcon` | Password Validation Icon |
| path-icon | `PathIcon` | Path Icon |
| pathfinder-crop-icon | `PathfinderCropIcon` | Pathfinder Crop Icon |
| pathfinder-divide-icon | `PathfinderDivideIcon` | Pathfinder Divide Icon |
| pathfinder-exclude-icon | `PathfinderExcludeIcon` | Pathfinder Exclude Icon |
| pathfinder-intersect-icon | `PathfinderIntersectIcon` | Pathfinder Intersect Icon |
| pathfinder-merge-icon | `PathfinderMergeIcon` | Pathfinder Merge Icon |
| pathfinder-minus-back-icon | `PathfinderMinusBackIcon` | Pathfinder Minus Back Icon |
| pathfinder-minus-front-icon | `PathfinderMinusFrontIcon` | Pathfinder Minus Front Icon |
| pathfinder-outline-icon | `PathfinderOutlineIcon` | Pathfinder Outline Icon |
| pathfinder-trim-icon | `PathfinderTrimIcon` | Pathfinder Trim Icon |
| pathfinder-unite-icon | `PathfinderUniteIcon` | Pathfinder Unite Icon |
| patio-icon | `PatioIcon` | Patio Icon |
| pause-icon | `PauseIcon` | Pause Icon |
| pavilon-icon | `PavilonIcon` | Pavilon Icon |
| pay-by-check-icon | `PayByCheckIcon` | Pay By Check Icon |
| payment-success01-icon | `PaymentSuccess01Icon` | Payment Success01 Icon |
| payment-success02-icon | `PaymentSuccess02Icon` | Payment Success02 Icon |
| payoneer-icon | `PayoneerIcon` | Payoneer Icon |
| paypal-icon | `PaypalIcon` | Paypal Icon |
| pdf01-icon | `Pdf01Icon` | Pdf01 Icon |
| pdf02-icon | `Pdf02Icon` | Pdf02 Icon |
| peer-to-peer01-icon | `PeerToPeer01Icon` | Peer To Peer01 Icon |
| peer-to-peer02-icon | `PeerToPeer02Icon` | Peer To Peer02 Icon |
| peer-to-peer03-icon | `PeerToPeer03Icon` | Peer To Peer03 Icon |
| pen-connect-bluetooth-icon | `PenConnectBluetoothIcon` | Pen Connect Bluetooth Icon |
| pen-connect-usb-icon | `PenConnectUsbIcon` | Pen Connect Usb Icon |
| pen-connect-wifi-icon | `PenConnectWifiIcon` | Pen Connect Wifi Icon |
| pen-tool-add-icon | `PenToolAddIcon` | Pen Tool Add Icon |
| pen-tool-minus-icon | `PenToolMinusIcon` | Pen Tool Minus Icon |
| pen-tool01-icon | `PenTool01Icon` | Pen Tool01 Icon |
| pen-tool02-icon | `PenTool02Icon` | Pen Tool02 Icon |
| pen-tool03-icon | `PenTool03Icon` | Pen Tool03 Icon |
| pencil-edit01-icon | `PencilEdit01Icon` | Pencil Edit01 Icon |
| pencil-edit02-icon | `PencilEdit02Icon` | Pencil Edit02 Icon |
| pencil-icon | `PencilIcon` | Pencil Icon |
| pendulum-icon | `PendulumIcon` | Pendulum Icon |
| pensive-icon | `PensiveIcon` | Pensive Icon |
| pentagon-icon | `PentagonIcon` | Pentagon Icon |
| pentagon01-icon | `Pentagon01Icon` | Pentagon01 Icon |
| percent-circle-icon | `PercentCircleIcon` | Percent Circle Icon |
| percent-icon | `PercentIcon` | Percent Icon |
| percent-square-icon | `PercentSquareIcon` | Percent Square Icon |
| perfume-icon | `PerfumeIcon` | Perfume Icon |
| periscope-icon | `PeriscopeIcon` | Periscope Icon |
| permanent-job-icon | `PermanentJobIcon` | Permanent Job Icon |
| perspective-icon | `PerspectiveIcon` | Perspective Icon |
| phone-off01-icon | `PhoneOff01Icon` | Phone Off01 Icon |
| phone-off02-icon | `PhoneOff02Icon` | Phone Off02 Icon |
| php-icon | `PhpIcon` | Php Icon |
| physics-icon | `PhysicsIcon` | Physics Icon |
| pi-circle-icon | `PiCircleIcon` | Pi Circle Icon |
| pi-icon | `PiIcon` | Pi Icon |
| pi-square-icon | `PiSquareIcon` | Pi Square Icon |
| picasa-icon | `PicasaIcon` | Picasa Icon |
| pickup01-icon | `Pickup01Icon` | Pickup01 Icon |
| pickup02-icon | `Pickup02Icon` | Pickup02 Icon |
| picture-in-picture-exit-icon | `PictureInPictureExitIcon` | Picture In Picture Exit Icon |
| picture-in-picture-on-icon | `PictureInPictureOnIcon` | Picture In Picture On Icon |
| pie-chart-icon | `PieChartIcon` | Pie Chart Icon |
| pie-chart-square-icon | `PieChartSquareIcon` | Pie Chart Square Icon |
| pie-icon | `PieIcon` | Pie Icon |
| piggy-bank-icon | `PiggyBankIcon` | Piggy Bank Icon |
| pin-code-icon | `PinCodeIcon` | Pin Code Icon |
| pin-icon | `PinIcon` | Pin Icon |
| pin-location01-icon | `PinLocation01Icon` | Pin Location01 Icon |
| pin-location02-icon | `PinLocation02Icon` | Pin Location02 Icon |
| pin-location03-icon | `PinLocation03Icon` | Pin Location03 Icon |
| pin-off-icon | `PinOffIcon` | Pin Off Icon |
| pinterest-icon | `PinterestIcon` | Pinterest Icon |
| pipeline-icon | `PipelineIcon` | Pipeline Icon |
| pisa-tower-icon | `PisaTowerIcon` | Pisa Tower Icon |
| pizza-cutter-icon | `PizzaCutterIcon` | Pizza Cutter Icon |
| pizza01-icon | `Pizza01Icon` | Pizza01 Icon |
| pizza02-icon | `Pizza02Icon` | Pizza02 Icon |
| plane-icon | `PlaneIcon` | Plane Icon |
| plate-icon | `PlateIcon` | Plate Icon |
| plaxo-icon | `PlaxoIcon` | Plaxo Icon |
| play-circle-icon | `PlayCircleIcon` | Play Circle Icon |
| play-icon | `PlayIcon` | Play Icon |
| play-list-add-icon | `PlayListAddIcon` | Play List Add Icon |
| play-list-favourite01-icon | `PlayListFavourite01Icon` | Play List Favourite01 Icon |
| play-list-favourite02-icon | `PlayListFavourite02Icon` | Play List Favourite02 Icon |
| play-list-icon | `PlayListIcon` | Play List Icon |
| play-list-minus-icon | `PlayListMinusIcon` | Play List Minus Icon |
| play-list-remove-icon | `PlayListRemoveIcon` | Play List Remove Icon |
| play-square-icon | `PlaySquareIcon` | Play Square Icon |
| play-store-icon | `PlayStoreIcon` | Play Store Icon |
| playlist01-icon | `Playlist01Icon` | Playlist01 Icon |
| playlist02-icon | `Playlist02Icon` | Playlist02 Icon |
| playlist03-icon | `Playlist03Icon` | Playlist03 Icon |
| plaza-icon | `PlazaIcon` | Plaza Icon |
| plug-socket-icon | `PlugSocketIcon` | Plug Socket Icon |
| plug01-icon | `Plug01Icon` | Plug01 Icon |
| plug02-icon | `Plug02Icon` | Plug02 Icon |
| plus-minus-circle01-icon | `PlusMinusCircle01Icon` | Plus Minus Circle01 Icon |
| plus-minus-circle02-icon | `PlusMinusCircle02Icon` | Plus Minus Circle02 Icon |
| plus-minus-square01-icon | `PlusMinusSquare01Icon` | Plus Minus Square01 Icon |
| plus-minus-square02-icon | `PlusMinusSquare02Icon` | Plus Minus Square02 Icon |
| plus-minus01-icon | `PlusMinus01Icon` | Plus Minus01 Icon |
| plus-minus02-icon | `PlusMinus02Icon` | Plus Minus02 Icon |
| plus-sign-circle-icon | `PlusSignCircleIcon` | Plus Sign Circle Icon |
| plus-sign-icon | `PlusSignIcon` | Plus Sign Icon |
| plus-sign-square-icon | `PlusSignSquareIcon` | Plus Sign Square Icon |
| png01-icon | `Png01Icon` | Png01 Icon |
| png02-icon | `Png02Icon` | Png02 Icon |
| podium-icon | `PodiumIcon` | Podium Icon |
| pointing-left01-icon | `PointingLeft01Icon` | Pointing Left01 Icon |
| pointing-left02-icon | `PointingLeft02Icon` | Pointing Left02 Icon |
| pointing-left03-icon | `PointingLeft03Icon` | Pointing Left03 Icon |
| pointing-left04-icon | `PointingLeft04Icon` | Pointing Left04 Icon |
| pointing-left05-icon | `PointingLeft05Icon` | Pointing Left05 Icon |
| pointing-left06-icon | `PointingLeft06Icon` | Pointing Left06 Icon |
| pointing-left07-icon | `PointingLeft07Icon` | Pointing Left07 Icon |
| pointing-left08-icon | `PointingLeft08Icon` | Pointing Left08 Icon |
| pointing-right01-icon | `PointingRight01Icon` | Pointing Right01 Icon |
| pointing-right02-icon | `PointingRight02Icon` | Pointing Right02 Icon |
| pointing-right03-icon | `PointingRight03Icon` | Pointing Right03 Icon |
| pointing-right04-icon | `PointingRight04Icon` | Pointing Right04 Icon |
| pointing-right05-icon | `PointingRight05Icon` | Pointing Right05 Icon |
| pointing-right06-icon | `PointingRight06Icon` | Pointing Right06 Icon |
| pointing-right07-icon | `PointingRight07Icon` | Pointing Right07 Icon |
| pointing-right08-icon | `PointingRight08Icon` | Pointing Right08 Icon |
| pokeball-icon | `PokeballIcon` | Pokeball Icon |
| pokemon-icon | `PokemonIcon` | Pokemon Icon |
| police-badge-icon | `PoliceBadgeIcon` | Police Badge Icon |
| police-cap-icon | `PoliceCapIcon` | Police Cap Icon |
| police-car-icon | `PoliceCarIcon` | Police Car Icon |
| police-station-icon | `PoliceStationIcon` | Police Station Icon |
| policy-icon | `PolicyIcon` | Policy Icon |
| polygon-icon | `PolygonIcon` | Polygon Icon |
| pool-icon | `PoolIcon` | Pool Icon |
| pool-table-icon | `PoolTableIcon` | Pool Table Icon |
| poop-icon | `PoopIcon` | Poop Icon |
| popcorn-icon | `PopcornIcon` | Popcorn Icon |
| pot01-icon | `Pot01Icon` | Pot01 Icon |
| pot02-icon | `Pot02Icon` | Pot02 Icon |
| potion-icon | `PotionIcon` | Potion Icon |
| pound-circle-icon | `PoundCircleIcon` | Pound Circle Icon |
| pound-icon | `PoundIcon` | Pound Icon |
| pound-receive-icon | `PoundReceiveIcon` | Pound Receive Icon |
| pound-send-icon | `PoundSendIcon` | Pound Send Icon |
| pound-square-icon | `PoundSquareIcon` | Pound Square Icon |
| power-service-icon | `PowerServiceIcon` | Power Service Icon |
| power-socket01-icon | `PowerSocket01Icon` | Power Socket01 Icon |
| power-socket02-icon | `PowerSocket02Icon` | Power Socket02 Icon |
| ppt01-icon | `Ppt01Icon` | Ppt01 Icon |
| ppt02-icon | `Ppt02Icon` | Ppt02 Icon |
| prawn-icon | `PrawnIcon` | Prawn Icon |
| prayer-rug01-icon | `PrayerRug01Icon` | Prayer Rug01 Icon |
| prayer-rug02-icon | `PrayerRug02Icon` | Prayer Rug02 Icon |
| preference-horizontal-icon | `PreferenceHorizontalIcon` | Preference Horizontal Icon |
| preference-vertical-icon | `PreferenceVerticalIcon` | Preference Vertical Icon |
| prescription-icon | `PrescriptionIcon` | Prescription Icon |
| presentation-bar-chart01-icon | `PresentationBarChart01Icon` | Presentation Bar Chart01 Icon |
| presentation-bar-chart02-icon | `PresentationBarChart02Icon` | Presentation Bar Chart02 Icon |
| presentation-line-chart01-icon | `PresentationLineChart01Icon` | Presentation Line Chart01 Icon |
| presentation-line-chart02-icon | `PresentationLineChart02Icon` | Presentation Line Chart02 Icon |
| presentation-online-icon | `PresentationOnlineIcon` | Presentation Online Icon |
| presentation-podium-icon | `PresentationPodiumIcon` | Presentation Podium Icon |
| presentation01-icon | `Presentation01Icon` | Presentation01 Icon |
| presentation02-icon | `Presentation02Icon` | Presentation02 Icon |
| presentation03-icon | `Presentation03Icon` | Presentation03 Icon |
| presentation04-icon | `Presentation04Icon` | Presentation04 Icon |
| presentation05-icon | `Presentation05Icon` | Presentation05 Icon |
| presentation06-icon | `Presentation06Icon` | Presentation06 Icon |
| presentation07-icon | `Presentation07Icon` | Presentation07 Icon |
| previous-icon | `PreviousIcon` | Previous Icon |
| printer-icon | `PrinterIcon` | Printer Icon |
| printer-off-icon | `PrinterOffIcon` | Printer Off Icon |
| prism-icon | `PrismIcon` | Prism Icon |
| prism01-icon | `Prism01Icon` | Prism01 Icon |
| prison-guard-icon | `PrisonGuardIcon` | Prison Guard Icon |
| prison-icon | `PrisonIcon` | Prison Icon |
| prisoner-icon | `PrisonerIcon` | Prisoner Icon |
| product-loading-icon | `ProductLoadingIcon` | Product Loading Icon |
| profile-icon | `ProfileIcon` | Profile Icon |
| profile02-icon | `Profile02Icon` | Profile02 Icon |
| profit-icon | `ProfitIcon` | Profit Icon |
| programming-flag-icon | `ProgrammingFlagIcon` | Programming Flag Icon |
| projector-icon | `ProjectorIcon` | Projector Icon |
| projector01-icon | `Projector01Icon` | Projector01 Icon |
| promotion-icon | `PromotionIcon` | Promotion Icon |
| property-add-icon | `PropertyAddIcon` | Property Add Icon |
| property-delete-icon | `PropertyDeleteIcon` | Property Delete Icon |
| property-edit-icon | `PropertyEditIcon` | Property Edit Icon |
| property-new-icon | `PropertyNewIcon` | Property New Icon |
| property-search-icon | `PropertySearchIcon` | Property Search Icon |
| property-view-icon | `PropertyViewIcon` | Property View Icon |
| protection-mask-icon | `ProtectionMaskIcon` | Protection Mask Icon |
| pulley-icon | `PulleyIcon` | Pulley Icon |
| pumpkin-icon | `PumpkinIcon` | Pumpkin Icon |
| punch-icon | `PunchIcon` | Punch Icon |
| punching-ball01-icon | `PunchingBall01Icon` | Punching Ball01 Icon |
| punching-ball02-icon | `PunchingBall02Icon` | Punching Ball02 Icon |
| purse-icon | `PurseIcon` | Purse Icon |
| purse01-icon | `Purse01Icon` | Purse01 Icon |
| push-up-bar-icon | `PushUpBarIcon` | Push Up Bar Icon |
| puzzle-icon | `PuzzleIcon` | Puzzle Icon |
| pyramid-icon | `PyramidIcon` | Pyramid Icon |
| pyramid-maslowo-icon | `PyramidMaslowoIcon` | Pyramid Maslowo Icon |
| pyramid-structure01-icon | `PyramidStructure01Icon` | Pyramid Structure01 Icon |
| pyramid-structure02-icon | `PyramidStructure02Icon` | Pyramid Structure02 Icon |
| qq-plot-icon | `QqPlotIcon` | Qq Plot Icon |
| qr-code-icon | `QrCodeIcon` | Qr Code Icon |
| qr-code01-icon | `QrCode01Icon` | Qr Code01 Icon |
| question-icon | `QuestionIcon` | Question Icon |
| queue01-icon | `Queue01Icon` | Queue01 Icon |
| queue02-icon | `Queue02Icon` | Queue02 Icon |
| quill-write01-icon | `QuillWrite01Icon` | Quill Write01 Icon |
| quill-write02-icon | `QuillWrite02Icon` | Quill Write02 Icon |
| quora-icon | `QuoraIcon` | Quora Icon |
| quote-down-circle-icon | `QuoteDownCircleIcon` | Quote Down Circle Icon |
| quote-down-icon | `QuoteDownIcon` | Quote Down Icon |
| quote-down-square-icon | `QuoteDownSquareIcon` | Quote Down Square Icon |
| quote-up-circle-icon | `QuoteUpCircleIcon` | Quote Up Circle Icon |
| quote-up-icon | `QuoteUpIcon` | Quote Up Icon |
| quote-up-square-icon | `QuoteUpSquareIcon` | Quote Up Square Icon |
| quran01-icon | `Quran01Icon` | Quran01 Icon |
| quran02-icon | `Quran02Icon` | Quran02 Icon |
| quran03-icon | `Quran03Icon` | Quran03 Icon |
| racing-flag-icon | `RacingFlagIcon` | Racing Flag Icon |
| radar01-icon | `Radar01Icon` | Radar01 Icon |
| radar02-icon | `Radar02Icon` | Radar02 Icon |
| radial-icon | `RadialIcon` | Radial Icon |
| radio-icon | `RadioIcon` | Radio Icon |
| radio01-icon | `Radio01Icon` | Radio01 Icon |
| radio02-icon | `Radio02Icon` | Radio02 Icon |
| radioactive-alert-icon | `RadioactiveAlertIcon` | Radioactive Alert Icon |
| radius-icon | `RadiusIcon` | Radius Icon |
| rain-double-drop-icon | `RainDoubleDropIcon` | Rain Double Drop Icon |
| rain-drop-icon | `RainDropIcon` | Rain Drop Icon |
| rain-icon | `RainIcon` | Rain Icon |
| rainbow-icon | `RainbowIcon` | Rainbow Icon |
| ramadhan-month-icon | `RamadhanMonthIcon` | Ramadhan Month Icon |
| ramadhan01-icon | `Ramadhan01Icon` | Ramadhan01 Icon |
| ramadhan02-icon | `Ramadhan02Icon` | Ramadhan02 Icon |
| ranking-icon | `RankingIcon` | Ranking Icon |
| raw01-icon | `Raw01Icon` | Raw01 Icon |
| raw02-icon | `Raw02Icon` | Raw02 Icon |
| re-icon | `ReIcon` | Re Icon |
| react-icon | `ReactIcon` | React Icon |
| real-estate01-icon | `RealEstate01Icon` | Real Estate01 Icon |
| real-estate02-icon | `RealEstate02Icon` | Real Estate02 Icon |
| record-icon | `RecordIcon` | Record Icon |
| rectangular-icon | `RectangularIcon` | Rectangular Icon |
| rectangular01-icon | `Rectangular01Icon` | Rectangular01 Icon |
| recycle01-icon | `Recycle01Icon` | Recycle01 Icon |
| recycle02-icon | `Recycle02Icon` | Recycle02 Icon |
| recycle03-icon | `Recycle03Icon` | Recycle03 Icon |
| reddit-icon | `RedditIcon` | Reddit Icon |
| reflex-icon | `ReflexIcon` | Reflex Icon |
| refresh-icon | `RefreshIcon` | Refresh Icon |
| refrigerator-icon | `RefrigeratorIcon` | Refrigerator Icon |
| register-icon | `RegisterIcon` | Register Icon |
| registered-icon | `RegisteredIcon` | Registered Icon |
| relieved01-icon | `Relieved01Icon` | Relieved01 Icon |
| relieved02-icon | `Relieved02Icon` | Relieved02 Icon |
| reload-icon | `ReloadIcon` | Reload Icon |
| reminder-icon | `ReminderIcon` | Reminder Icon |
| remote-control-icon | `RemoteControlIcon` | Remote Control Icon |
| remove-circle-half-dot-icon | `RemoveCircleHalfDotIcon` | Remove Circle Half Dot Icon |
| remove-circle-icon | `RemoveCircleIcon` | Remove Circle Icon |
| remove-pi-icon | `RemovePiIcon` | Remove Pi Icon |
| remove-square-icon | `RemoveSquareIcon` | Remove Square Icon |
| remove01-icon | `Remove01Icon` | Remove01 Icon |
| remove02-icon | `Remove02Icon` | Remove02 Icon |
| renewable-energy-icon | `RenewableEnergyIcon` | Renewable Energy Icon |
| renewable-energy01-icon | `RenewableEnergy01Icon` | Renewable Energy01 Icon |
| repeat-icon | `RepeatIcon` | Repeat Icon |
| repeat-off-icon | `RepeatOffIcon` | Repeat Off Icon |
| repeat-one01-icon | `RepeatOne01Icon` | Repeat One01 Icon |
| repeat-one02-icon | `RepeatOne02Icon` | Repeat One02 Icon |
| repository-icon | `RepositoryIcon` | Repository Icon |
| resize01-icon | `Resize01Icon` | Resize01 Icon |
| resize02-icon | `Resize02Icon` | Resize02 Icon |
| resources-add-icon | `ResourcesAddIcon` | Resources Add Icon |
| resources-remove-icon | `ResourcesRemoveIcon` | Resources Remove Icon |
| restore-bin-icon | `RestoreBinIcon` | Restore Bin Icon |
| rhombus-icon | `RhombusIcon` | Rhombus Icon |
| rhombus01-icon | `Rhombus01Icon` | Rhombus01 Icon |
| rice-bowl01-icon | `RiceBowl01Icon` | Rice Bowl01 Icon |
| rice-bowl02-icon | `RiceBowl02Icon` | Rice Bowl02 Icon |
| right-angle-icon | `RightAngleIcon` | Right Angle Icon |
| right-to-left-block-quote-icon | `RightToLeftBlockQuoteIcon` | Right To Left Block Quote Icon |
| right-to-left-list-bullet-icon | `RightToLeftListBulletIcon` | Right To Left List Bullet Icon |
| right-to-left-list-dash-icon | `RightToLeftListDashIcon` | Right To Left List Dash Icon |
| right-to-left-list-number-icon | `RightToLeftListNumberIcon` | Right To Left List Number Icon |
| right-to-left-list-triangle-icon | `RightToLeftListTriangleIcon` | Right To Left List Triangle Icon |
| right-triangle-icon | `RightTriangleIcon` | Right Triangle Icon |
| ripple-icon | `RippleIcon` | Ripple Icon |
| road-icon | `RoadIcon` | Road Icon |
| road-location01-icon | `RoadLocation01Icon` | Road Location01 Icon |
| road-location02-icon | `RoadLocation02Icon` | Road Location02 Icon |
| road-wayside-icon | `RoadWaysideIcon` | Road Wayside Icon |
| road01-icon | `Road01Icon` | Road01 Icon |
| road02-icon | `Road02Icon` | Road02 Icon |
| robotic-icon | `RoboticIcon` | Robotic Icon |
| rocket-icon | `RocketIcon` | Rocket Icon |
| rocket01-icon | `Rocket01Icon` | Rocket01 Icon |
| rocket02-icon | `Rocket02Icon` | Rocket02 Icon |
| rocking-chair-icon | `RockingChairIcon` | Rocking Chair Icon |
| roller-skate-icon | `RollerSkateIcon` | Roller Skate Icon |
| rolling-pin-icon | `RollingPinIcon` | Rolling Pin Icon |
| root-circle-icon | `RootCircleIcon` | Root Circle Icon |
| root-first-bracket-icon | `RootFirstBracketIcon` | Root First Bracket Icon |
| root-first-brecket-icon | `RootFirstBrecketIcon` | Root First Brecket Icon |
| root-second-bracket-icon | `RootSecondBracketIcon` | Root Second Bracket Icon |
| root-second-brecket-icon | `RootSecondBrecketIcon` | Root Second Brecket Icon |
| root-third-bracket-icon | `RootThirdBracketIcon` | Root Third Bracket Icon |
| root-third-brecket-icon | `RootThirdBrecketIcon` | Root Third Brecket Icon |
| root01-icon | `Root01Icon` | Root01 Icon |
| root02-icon | `Root02Icon` | Root02 Icon |
| rotate-bottom-left-icon | `RotateBottomLeftIcon` | Rotate Bottom Left Icon |
| rotate-bottom-right-icon | `RotateBottomRightIcon` | Rotate Bottom Right Icon |
| rotate-clockwise-icon | `RotateClockwiseIcon` | Rotate Clockwise Icon |
| rotate-crop-icon | `RotateCropIcon` | Rotate Crop Icon |
| rotate-left01-icon | `RotateLeft01Icon` | Rotate Left01 Icon |
| rotate-left02-icon | `RotateLeft02Icon` | Rotate Left02 Icon |
| rotate-left03-icon | `RotateLeft03Icon` | Rotate Left03 Icon |
| rotate-left04-icon | `RotateLeft04Icon` | Rotate Left04 Icon |
| rotate-left05-icon | `RotateLeft05Icon` | Rotate Left05 Icon |
| rotate-left06-icon | `RotateLeft06Icon` | Rotate Left06 Icon |
| rotate-right01-icon | `RotateRight01Icon` | Rotate Right01 Icon |
| rotate-right02-icon | `RotateRight02Icon` | Rotate Right02 Icon |
| rotate-right03-icon | `RotateRight03Icon` | Rotate Right03 Icon |
| rotate-right04-icon | `RotateRight04Icon` | Rotate Right04 Icon |
| rotate-right05-icon | `RotateRight05Icon` | Rotate Right05 Icon |
| rotate-right06-icon | `RotateRight06Icon` | Rotate Right06 Icon |
| rotate-square-icon | `RotateSquareIcon` | Rotate Square Icon |
| rotate-top-left-icon | `RotateTopLeftIcon` | Rotate Top Left Icon |
| rotate-top-right-icon | `RotateTopRightIcon` | Rotate Top Right Icon |
| rotate01-icon | `Rotate01Icon` | Rotate01 Icon |
| rotate02-icon | `Rotate02Icon` | Rotate02 Icon |
| rotate360-icon | `Rotate360Icon` | Rotate360 Icon |
| route-block-icon | `RouteBlockIcon` | Route Block Icon |
| route01-icon | `Route01Icon` | Route01 Icon |
| route02-icon | `Route02Icon` | Route02 Icon |
| route03-icon | `Route03Icon` | Route03 Icon |
| router-icon | `RouterIcon` | Router Icon |
| router01-icon | `Router01Icon` | Router01 Icon |
| router02-icon | `Router02Icon` | Router02 Icon |
| row-delete-icon | `RowDeleteIcon` | Row Delete Icon |
| row-insert-icon | `RowInsertIcon` | Row Insert Icon |
| rss-connected01-icon | `RssConnected01Icon` | Rss Connected01 Icon |
| rss-connected02-icon | `RssConnected02Icon` | Rss Connected02 Icon |
| rss-error-icon | `RssErrorIcon` | Rss Error Icon |
| rss-icon | `RssIcon` | Rss Icon |
| rss-locked-icon | `RssLockedIcon` | Rss Locked Icon |
| rss-unlocked-icon | `RssUnlockedIcon` | Rss Unlocked Icon |
| rub-el-hizb-icon | `RubElHizbIcon` | Rub El Hizb Icon |
| ruku-icon | `RukuIcon` | Ruku Icon |
| ruler-icon | `RulerIcon` | Ruler Icon |
| running-shoes-icon | `RunningShoesIcon` | Running Shoes Icon |
| sad-dizzy-icon | `SadDizzyIcon` | Sad Dizzy Icon |
| sad01-icon | `Sad01Icon` | Sad01 Icon |
| sad02-icon | `Sad02Icon` | Sad02 Icon |
| safari-icon | `SafariIcon` | Safari Icon |
| safe-delivery01-icon | `SafeDelivery01Icon` | Safe Delivery01 Icon |
| safe-delivery02-icon | `SafeDelivery02Icon` | Safe Delivery02 Icon |
| safe-icon | `SafeIcon` | Safe Icon |
| safety-pin01-icon | `SafetyPin01Icon` | Safety Pin01 Icon |
| safety-pin02-icon | `SafetyPin02Icon` | Safety Pin02 Icon |
| sailboat-coastal-icon | `SailboatCoastalIcon` | Sailboat Coastal Icon |
| sailboat-offshore-icon | `SailboatOffshoreIcon` | Sailboat Offshore Icon |
| salah-icon | `SalahIcon` | Salah Icon |
| salah-time-icon | `SalahTimeIcon` | Salah Time Icon |
| sale-tag01-icon | `SaleTag01Icon` | Sale Tag01 Icon |
| sale-tag02-icon | `SaleTag02Icon` | Sale Tag02 Icon |
| sandals-icon | `SandalsIcon` | Sandals Icon |
| satellite-icon | `SatelliteIcon` | Satellite Icon |
| satellite01-icon | `Satellite01Icon` | Satellite01 Icon |
| satellite02-icon | `Satellite02Icon` | Satellite02 Icon |
| satellite03-icon | `Satellite03Icon` | Satellite03 Icon |
| saturn-icon | `SaturnIcon` | Saturn Icon |
| saturn01-icon | `Saturn01Icon` | Saturn01 Icon |
| saturn02-icon | `Saturn02Icon` | Saturn02 Icon |
| sausage-icon | `SausageIcon` | Sausage Icon |
| save-energy01-icon | `SaveEnergy01Icon` | Save Energy01 Icon |
| save-energy02-icon | `SaveEnergy02Icon` | Save Energy02 Icon |
| scheme-icon | `SchemeIcon` | Scheme Icon |
| school-bell01-icon | `SchoolBell01Icon` | School Bell01 Icon |
| school-bell02-icon | `SchoolBell02Icon` | School Bell02 Icon |
| school-bus-icon | `SchoolBusIcon` | School Bus Icon |
| school-icon | `SchoolIcon` | School Icon |
| school-report-card-icon | `SchoolReportCardIcon` | School Report Card Icon |
| school-tie-icon | `SchoolTieIcon` | School Tie Icon |
| school01-icon | `School01Icon` | School01 Icon |
| scissor-icon | `ScissorIcon` | Scissor Icon |
| scissor-rectangle-icon | `ScissorRectangleIcon` | Scissor Rectangle Icon |
| scissor01-icon | `Scissor01Icon` | Scissor01 Icon |
| scooter-electric-icon | `ScooterElectricIcon` | Scooter Electric Icon |
| scooter01-icon | `Scooter01Icon` | Scooter01 Icon |
| scooter02-icon | `Scooter02Icon` | Scooter02 Icon |
| scooter03-icon | `Scooter03Icon` | Scooter03 Icon |
| scooter04-icon | `Scooter04Icon` | Scooter04 Icon |
| screen-add-to-home-icon | `ScreenAddToHomeIcon` | Screen Add To Home Icon |
| screen-lock-rotation-icon | `ScreenLockRotationIcon` | Screen Lock Rotation Icon |
| screen-rotation-icon | `ScreenRotationIcon` | Screen Rotation Icon |
| scribd-icon | `ScribdIcon` | Scribd Icon |
| scroll-horizontal-icon | `ScrollHorizontalIcon` | Scroll Horizontal Icon |
| scroll-icon | `ScrollIcon` | Scroll Icon |
| scroll-vertical-icon | `ScrollVerticalIcon` | Scroll Vertical Icon |
| sd-card-icon | `SdCardIcon` | Sd Card Icon |
| seal-icon | `SealIcon` | Seal Icon |
| search-add-icon | `SearchAddIcon` | Search Add Icon |
| search-area-icon | `SearchAreaIcon` | Search Area Icon |
| search-circle-icon | `SearchCircleIcon` | Search Circle Icon |
| search-dollar-icon | `SearchDollarIcon` | Search Dollar Icon |
| search-focus-icon | `SearchFocusIcon` | Search Focus Icon |
| search-list01-icon | `SearchList01Icon` | Search List01 Icon |
| search-list02-icon | `SearchList02Icon` | Search List02 Icon |
| search-minus-icon | `SearchMinusIcon` | Search Minus Icon |
| search-remove-icon | `SearchRemoveIcon` | Search Remove Icon |
| search-replace-icon | `SearchReplaceIcon` | Search Replace Icon |
| search-square-icon | `SearchSquareIcon` | Search Square Icon |
| search-visual-icon | `SearchVisualIcon` | Search Visual Icon |
| search01-icon | `Search01Icon` | Search01 Icon |
| search02-icon | `Search02Icon` | Search02 Icon |
| searching-icon | `SearchingIcon` | Searching Icon |
| second-bracket-circle-icon | `SecondBracketCircleIcon` | Second Bracket Circle Icon |
| second-bracket-icon | `SecondBracketIcon` | Second Bracket Icon |
| second-bracket-square-icon | `SecondBracketSquareIcon` | Second Bracket Square Icon |
| second-brecket-circle-icon | `SecondBrecketCircleIcon` | Second Brecket Circle Icon |
| second-brecket-icon | `SecondBrecketIcon` | Second Brecket Icon |
| second-brecket-square-icon | `SecondBrecketSquareIcon` | Second Brecket Square Icon |
| secured-network-icon | `SecuredNetworkIcon` | Secured Network Icon |
| security-block-icon | `SecurityBlockIcon` | Security Block Icon |
| security-check-icon | `SecurityCheckIcon` | Security Check Icon |
| security-icon | `SecurityIcon` | Security Icon |
| security-lock-icon | `SecurityLockIcon` | Security Lock Icon |
| security-password-icon | `SecurityPasswordIcon` | Security Password Icon |
| security-validation-icon | `SecurityValidationIcon` | Security Validation Icon |
| security-wifi-icon | `SecurityWifiIcon` | Security Wifi Icon |
| segment-icon | `SegmentIcon` | Segment Icon |
| select01-icon | `Select01Icon` | Select01 Icon |
| select02-icon | `Select02Icon` | Select02 Icon |
| send-to-mobile-icon | `SendToMobileIcon` | Send To Mobile Icon |
| senseless-icon | `SenselessIcon` | Senseless Icon |
| sent-icon | `SentIcon` | Sent Icon |
| seo-icon | `SeoIcon` | Seo Icon |
| service-icon | `ServiceIcon` | Service Icon |
| setting-done01-icon | `SettingDone01Icon` | Setting Done01 Icon |
| setting-done02-icon | `SettingDone02Icon` | Setting Done02 Icon |
| setting-done03-icon | `SettingDone03Icon` | Setting Done03 Icon |
| setting-done04-icon | `SettingDone04Icon` | Setting Done04 Icon |
| setting-error03-icon | `SettingError03Icon` | Setting Error03 Icon |
| setting-error04-icon | `SettingError04Icon` | Setting Error04 Icon |
| setting06-icon | `Setting06Icon` | Setting06 Icon |
| setting07-icon | `Setting07Icon` | Setting07 Icon |
| settings-error01-icon | `SettingsError01Icon` | Settings Error01 Icon |
| settings-error02-icon | `SettingsError02Icon` | Settings Error02 Icon |
| settings01-icon | `Settings01Icon` | Settings01 Icon |
| settings02-icon | `Settings02Icon` | Settings02 Icon |
| settings03-icon | `Settings03Icon` | Settings03 Icon |
| settings04-icon | `Settings04Icon` | Settings04 Icon |
| settings05-icon | `Settings05Icon` | Settings05 Icon |
| setup01-icon | `Setup01Icon` | Setup01 Icon |
| setup02-icon | `Setup02Icon` | Setup02 Icon |
| shaka01-icon | `Shaka01Icon` | Shaka01 Icon |
| shaka02-icon | `Shaka02Icon` | Shaka02 Icon |
| shaka03-icon | `Shaka03Icon` | Shaka03 Icon |
| shaka04-icon | `Shaka04Icon` | Shaka04 Icon |
| shampoo-icon | `ShampooIcon` | Shampoo Icon |
| shapes-icon | `ShapesIcon` | Shapes Icon |
| share-knowledge-icon | `ShareKnowledgeIcon` | Share Knowledge Icon |
| share-location01-icon | `ShareLocation01Icon` | Share Location01 Icon |
| share-location02-icon | `ShareLocation02Icon` | Share Location02 Icon |
| share01-icon | `Share01Icon` | Share01 Icon |
| share02-icon | `Share02Icon` | Share02 Icon |
| share03-icon | `Share03Icon` | Share03 Icon |
| share04-icon | `Share04Icon` | Share04 Icon |
| share05-icon | `Share05Icon` | Share05 Icon |
| share06-icon | `Share06Icon` | Share06 Icon |
| share07-icon | `Share07Icon` | Share07 Icon |
| share08-icon | `Share08Icon` | Share08 Icon |
| shared-wifi-icon | `SharedWifiIcon` | Shared Wifi Icon |
| sharing-icon | `SharingIcon` | Sharing Icon |
| shellfish-icon | `ShellfishIcon` | Shellfish Icon |
| sheriff01-icon | `Sheriff01Icon` | Sheriff01 Icon |
| sheriff02-icon | `Sheriff02Icon` | Sheriff02 Icon |
| shield-blockchain-icon | `ShieldBlockchainIcon` | Shield Blockchain Icon |
| shield-energy-icon | `ShieldEnergyIcon` | Shield Energy Icon |
| shipment-tracking-icon | `ShipmentTrackingIcon` | Shipment Tracking Icon |
| shipping-center-icon | `ShippingCenterIcon` | Shipping Center Icon |
| shipping-loading-icon | `ShippingLoadingIcon` | Shipping Loading Icon |
| shipping-truck01-icon | `ShippingTruck01Icon` | Shipping Truck01 Icon |
| shipping-truck02-icon | `ShippingTruck02Icon` | Shipping Truck02 Icon |
| shirt01-icon | `Shirt01Icon` | Shirt01 Icon |
| shocked-icon | `ShockedIcon` | Shocked Icon |
| shop-sign-icon | `ShopSignIcon` | Shop Sign Icon |
| shopping-bag-add-icon | `ShoppingBagAddIcon` | Shopping Bag Add Icon |
| shopping-bag-check-icon | `ShoppingBagCheckIcon` | Shopping Bag Check Icon |
| shopping-bag-favorite-icon | `ShoppingBagFavoriteIcon` | Shopping Bag Favorite Icon |
| shopping-bag-remove-icon | `ShoppingBagRemoveIcon` | Shopping Bag Remove Icon |
| shopping-bag01-icon | `ShoppingBag01Icon` | Shopping Bag01 Icon |
| shopping-bag02-icon | `ShoppingBag02Icon` | Shopping Bag02 Icon |
| shopping-bag03-icon | `ShoppingBag03Icon` | Shopping Bag03 Icon |
| shopping-basket-add01-icon | `ShoppingBasketAdd01Icon` | Shopping Basket Add01 Icon |
| shopping-basket-add02-icon | `ShoppingBasketAdd02Icon` | Shopping Basket Add02 Icon |
| shopping-basket-add03-icon | `ShoppingBasketAdd03Icon` | Shopping Basket Add03 Icon |
| shopping-basket-check-in01-icon | `ShoppingBasketCheckIn01Icon` | Shopping Basket Check In01 Icon |
| shopping-basket-check-in02-icon | `ShoppingBasketCheckIn02Icon` | Shopping Basket Check In02 Icon |
| shopping-basket-check-in03-icon | `ShoppingBasketCheckIn03Icon` | Shopping Basket Check In03 Icon |
| shopping-basket-check-out01-icon | `ShoppingBasketCheckOut01Icon` | Shopping Basket Check Out01 Icon |
| shopping-basket-check-out02-icon | `ShoppingBasketCheckOut02Icon` | Shopping Basket Check Out02 Icon |
| shopping-basket-check-out03-icon | `ShoppingBasketCheckOut03Icon` | Shopping Basket Check Out03 Icon |
| shopping-basket-done01-icon | `ShoppingBasketDone01Icon` | Shopping Basket Done01 Icon |
| shopping-basket-done02-icon | `ShoppingBasketDone02Icon` | Shopping Basket Done02 Icon |
| shopping-basket-done03-icon | `ShoppingBasketDone03Icon` | Shopping Basket Done03 Icon |
| shopping-basket-favorite01-icon | `ShoppingBasketFavorite01Icon` | Shopping Basket Favorite01 Icon |
| shopping-basket-favorite02-icon | `ShoppingBasketFavorite02Icon` | Shopping Basket Favorite02 Icon |
| shopping-basket-favorite03-icon | `ShoppingBasketFavorite03Icon` | Shopping Basket Favorite03 Icon |
| shopping-basket-remove01-icon | `ShoppingBasketRemove01Icon` | Shopping Basket Remove01 Icon |
| shopping-basket-remove02-icon | `ShoppingBasketRemove02Icon` | Shopping Basket Remove02 Icon |
| shopping-basket-remove03-icon | `ShoppingBasketRemove03Icon` | Shopping Basket Remove03 Icon |
| shopping-basket-secure01-icon | `ShoppingBasketSecure01Icon` | Shopping Basket Secure01 Icon |
| shopping-basket-secure02-icon | `ShoppingBasketSecure02Icon` | Shopping Basket Secure02 Icon |
| shopping-basket-secure03-icon | `ShoppingBasketSecure03Icon` | Shopping Basket Secure03 Icon |
| shopping-basket01-icon | `ShoppingBasket01Icon` | Shopping Basket01 Icon |
| shopping-basket02-icon | `ShoppingBasket02Icon` | Shopping Basket02 Icon |
| shopping-basket03-icon | `ShoppingBasket03Icon` | Shopping Basket03 Icon |
| shopping-cart-add01-icon | `ShoppingCartAdd01Icon` | Shopping Cart Add01 Icon |
| shopping-cart-add02-icon | `ShoppingCartAdd02Icon` | Shopping Cart Add02 Icon |
| shopping-cart-check-in01-icon | `ShoppingCartCheckIn01Icon` | Shopping Cart Check In01 Icon |
| shopping-cart-check-in02-icon | `ShoppingCartCheckIn02Icon` | Shopping Cart Check In02 Icon |
| shopping-cart-check-out01-icon | `ShoppingCartCheckOut01Icon` | Shopping Cart Check Out01 Icon |
| shopping-cart-check-out02-icon | `ShoppingCartCheckOut02Icon` | Shopping Cart Check Out02 Icon |
| shopping-cart-check01-icon | `ShoppingCartCheck01Icon` | Shopping Cart Check01 Icon |
| shopping-cart-check02-icon | `ShoppingCartCheck02Icon` | Shopping Cart Check02 Icon |
| shopping-cart-favorite01-icon | `ShoppingCartFavorite01Icon` | Shopping Cart Favorite01 Icon |
| shopping-cart-favorite02-icon | `ShoppingCartFavorite02Icon` | Shopping Cart Favorite02 Icon |
| shopping-cart-remove01-icon | `ShoppingCartRemove01Icon` | Shopping Cart Remove01 Icon |
| shopping-cart-remove02-icon | `ShoppingCartRemove02Icon` | Shopping Cart Remove02 Icon |
| shopping-cart01-icon | `ShoppingCart01Icon` | Shopping Cart01 Icon |
| shopping-cart02-icon | `ShoppingCart02Icon` | Shopping Cart02 Icon |
| shorts-pants-icon | `ShortsPantsIcon` | Shorts Pants Icon |
| shuffle-icon | `ShuffleIcon` | Shuffle Icon |
| shuffle-square-icon | `ShuffleSquareIcon` | Shuffle Square Icon |
| shutterstock-icon | `ShutterstockIcon` | Shutterstock Icon |
| sidebar-bottom-icon | `SidebarBottomIcon` | Sidebar Bottom Icon |
| sidebar-left-icon | `SidebarLeftIcon` | Sidebar Left Icon |
| sidebar-left01-icon | `SidebarLeft01Icon` | Sidebar Left01 Icon |
| sidebar-right-icon | `SidebarRightIcon` | Sidebar Right Icon |
| sidebar-right01-icon | `SidebarRight01Icon` | Sidebar Right01 Icon |
| sidebar-top-icon | `SidebarTopIcon` | Sidebar Top Icon |
| sign-language-c-icon | `SignLanguageCIcon` | Sign Language C Icon |
| signal-full01-icon | `SignalFull01Icon` | Signal Full01 Icon |
| signal-full02-icon | `SignalFull02Icon` | Signal Full02 Icon |
| signal-icon | `SignalIcon` | Signal Icon |
| signal-low-medium-icon | `SignalLowMediumIcon` | Signal Low Medium Icon |
| signal-low01-icon | `SignalLow01Icon` | Signal Low01 Icon |
| signal-low02-icon | `SignalLow02Icon` | Signal Low02 Icon |
| signal-medium01-icon | `SignalMedium01Icon` | Signal Medium01 Icon |
| signal-medium02-icon | `SignalMedium02Icon` | Signal Medium02 Icon |
| signal-no01-icon | `SignalNo01Icon` | Signal No01 Icon |
| signal-no02-icon | `SignalNo02Icon` | Signal No02 Icon |
| signature-icon | `SignatureIcon` | Signature Icon |
| silence-icon | `SilenceIcon` | Silence Icon |
| simcard-dual-icon | `SimcardDualIcon` | Simcard Dual Icon |
| simcard01-icon | `Simcard01Icon` | Simcard01 Icon |
| simcard02-icon | `Simcard02Icon` | Simcard02 Icon |
| sin-icon | `SinIcon` | Sin Icon |
| sine01-icon | `Sine01Icon` | Sine01 Icon |
| sine02-icon | `Sine02Icon` | Sine02 Icon |
| sing-left-icon | `SingLeftIcon` | Sing Left Icon |
| sing-right-icon | `SingRightIcon` | Sing Right Icon |
| sink01-icon | `Sink01Icon` | Sink01 Icon |
| sink02-icon | `Sink02Icon` | Sink02 Icon |
| siri-icon | `SiriIcon` | Siri Icon |
| sketch-icon | `SketchIcon` | Sketch Icon |
| skew-icon | `SkewIcon` | Skew Icon |
| skipping-rope-icon | `SkippingRopeIcon` | Skipping Rope Icon |
| skull-icon | `SkullIcon` | Skull Icon |
| skype-icon | `SkypeIcon` | Skype Icon |
| slack-icon | `SlackIcon` | Slack Icon |
| sleeping-icon | `SleepingIcon` | Sleeping Icon |
| sleeveless-icon | `SleevelessIcon` | Sleeveless Icon |
| sliders-horizontal-icon | `SlidersHorizontalIcon` | Sliders Horizontal Icon |
| sliders-vertical-icon | `SlidersVerticalIcon` | Sliders Vertical Icon |
| slideshare-icon | `SlideshareIcon` | Slideshare Icon |
| slow-winds-icon | `SlowWindsIcon` | Slow Winds Icon |
| smart-ac-icon | `SmartAcIcon` | Smart Ac Icon |
| smart-icon | `SmartIcon` | Smart Icon |
| smart-phone-landscape-icon | `SmartPhoneLandscapeIcon` | Smart Phone Landscape Icon |
| smart-phone01-icon | `SmartPhone01Icon` | Smart Phone01 Icon |
| smart-phone02-icon | `SmartPhone02Icon` | Smart Phone02 Icon |
| smart-phone03-icon | `SmartPhone03Icon` | Smart Phone03 Icon |
| smart-phone04-icon | `SmartPhone04Icon` | Smart Phone04 Icon |
| smart-watch01-icon | `SmartWatch01Icon` | Smart Watch01 Icon |
| smart-watch02-icon | `SmartWatch02Icon` | Smart Watch02 Icon |
| smart-watch03-icon | `SmartWatch03Icon` | Smart Watch03 Icon |
| smart-watch04-icon | `SmartWatch04Icon` | Smart Watch04 Icon |
| smartphone-lost-wifi-icon | `SmartphoneLostWifiIcon` | Smartphone Lost Wifi Icon |
| smartphone-wifi-icon | `SmartphoneWifiIcon` | Smartphone Wifi Icon |
| smile-dizzy-icon | `SmileDizzyIcon` | Smile Dizzy Icon |
| smile-icon | `SmileIcon` | Smile Icon |
| snail-icon | `SnailIcon` | Snail Icon |
| snapchat-icon | `SnapchatIcon` | Snapchat Icon |
| snow-icon | `SnowIcon` | Snow Icon |
| soda-can-icon | `SodaCanIcon` | Soda Can Icon |
| sofa-single-icon | `SofaSingleIcon` | Sofa Single Icon |
| sofa01-icon | `Sofa01Icon` | Sofa01 Icon |
| sofa02-icon | `Sofa02Icon` | Sofa02 Icon |
| sofa03-icon | `Sofa03Icon` | Sofa03 Icon |
| soft-drink01-icon | `SoftDrink01Icon` | Soft Drink01 Icon |
| soft-drink02-icon | `SoftDrink02Icon` | Soft Drink02 Icon |
| software-icon | `SoftwareIcon` | Software Icon |
| software-license-icon | `SoftwareLicenseIcon` | Software License Icon |
| software-uninstall-icon | `SoftwareUninstallIcon` | Software Uninstall Icon |
| soil-moisture-field-icon | `SoilMoistureFieldIcon` | Soil Moisture Field Icon |
| soil-moisture-global-icon | `SoilMoistureGlobalIcon` | Soil Moisture Global Icon |
| soil-temperature-field-icon | `SoilTemperatureFieldIcon` | Soil Temperature Field Icon |
| soil-temperature-global-icon | `SoilTemperatureGlobalIcon` | Soil Temperature Global Icon |
| solar-energy-icon | `SolarEnergyIcon` | Solar Energy Icon |
| solar-panel01-icon | `SolarPanel01Icon` | Solar Panel01 Icon |
| solar-panel02-icon | `SolarPanel02Icon` | Solar Panel02 Icon |
| solar-panel03-icon | `SolarPanel03Icon` | Solar Panel03 Icon |
| solar-panel04-icon | `SolarPanel04Icon` | Solar Panel04 Icon |
| solar-panel05-icon | `SolarPanel05Icon` | Solar Panel05 Icon |
| solar-power-icon | `SolarPowerIcon` | Solar Power Icon |
| solar-system-icon | `SolarSystemIcon` | Solar System Icon |
| solar-system01-icon | `SolarSystem01Icon` | Solar System01 Icon |
| solid-line01-icon | `SolidLine01Icon` | Solid Line01 Icon |
| solid-line02-icon | `SolidLine02Icon` | Solid Line02 Icon |
| sort-by-down01-icon | `SortByDown01Icon` | Sort By Down01 Icon |
| sort-by-down02-icon | `SortByDown02Icon` | Sort By Down02 Icon |
| sort-by-up01-icon | `SortByUp01Icon` | Sort By Up01 Icon |
| sort-by-up02-icon | `SortByUp02Icon` | Sort By Up02 Icon |
| sorting-a-z01-icon | `SortingAZ01Icon` | Sorting A Z01 Icon |
| sorting-a-z02-icon | `SortingAZ02Icon` | Sorting A Z02 Icon |
| sorting-down-icon | `SortingDownIcon` | Sorting Down Icon |
| sorting-up-icon | `SortingUpIcon` | Sorting Up Icon |
| sorting-z-a01-icon | `SortingZA01Icon` | Sorting Z A01 Icon |
| sorting01-icon | `Sorting01Icon` | Sorting01 Icon |
| sorting02-icon | `Sorting02Icon` | Sorting02 Icon |
| sorting03-icon | `Sorting03Icon` | Sorting03 Icon |
| sorting04-icon | `Sorting04Icon` | Sorting04 Icon |
| sorting05-icon | `Sorting05Icon` | Sorting05 Icon |
| sorting19-icon | `Sorting19Icon` | Sorting19 Icon |
| sorting91-icon | `Sorting91Icon` | Sorting91 Icon |
| soundcloud-icon | `SoundcloudIcon` | Soundcloud Icon |
| source-code-circle-icon | `SourceCodeCircleIcon` | Source Code Circle Icon |
| source-code-icon | `SourceCodeIcon` | Source Code Icon |
| source-code-square-icon | `SourceCodeSquareIcon` | Source Code Square Icon |
| spaceship-icon | `SpaceshipIcon` | Spaceship Icon |
| spades-icon | `SpadesIcon` | Spades Icon |
| spaghetti-icon | `SpaghettiIcon` | Spaghetti Icon |
| spam-icon | `SpamIcon` | Spam Icon |
| sparkles-icon | `SparklesIcon` | Sparkles Icon |
| spartan-helmet-icon | `SpartanHelmetIcon` | Spartan Helmet Icon |
| spatula-icon | `SpatulaIcon` | Spatula Icon |
| speaker-icon | `SpeakerIcon` | Speaker Icon |
| speaker01-icon | `Speaker01Icon` | Speaker01 Icon |
| speech-to-text-icon | `SpeechToTextIcon` | Speech To Text Icon |
| speed-train01-icon | `SpeedTrain01Icon` | Speed Train01 Icon |
| speed-train02-icon | `SpeedTrain02Icon` | Speed Train02 Icon |
| sperm-icon | `SpermIcon` | Sperm Icon |
| sphere-icon | `SphereIcon` | Sphere Icon |
| spirals-icon | `SpiralsIcon` | Spirals Icon |
| spoon-icon | `SpoonIcon` | Spoon Icon |
| spotify-icon | `SpotifyIcon` | Spotify Icon |
| sql-icon | `SqlIcon` | Sql Icon |
| square-arrow-data-transfer-diagonal-icon | `SquareArrowDataTransferDiagonalIcon` | Square Arrow Data Transfer Diagonal Icon |
| square-arrow-data-transfer-horizontal-icon | `SquareArrowDataTransferHorizontalIcon` | Square Arrow Data Transfer Horizontal Icon |
| square-arrow-data-transfer-vertical-icon | `SquareArrowDataTransferVerticalIcon` | Square Arrow Data Transfer Vertical Icon |
| square-arrow-diagonal01-icon | `SquareArrowDiagonal01Icon` | Square Arrow Diagonal01 Icon |
| square-arrow-diagonal02-icon | `SquareArrowDiagonal02Icon` | Square Arrow Diagonal02 Icon |
| square-arrow-down-double-icon | `SquareArrowDownDoubleIcon` | Square Arrow Down Double Icon |
| square-arrow-down-left-icon | `SquareArrowDownLeftIcon` | Square Arrow Down Left Icon |
| square-arrow-down-right-icon | `SquareArrowDownRightIcon` | Square Arrow Down Right Icon |
| square-arrow-down01-icon | `SquareArrowDown01Icon` | Square Arrow Down01 Icon |
| square-arrow-down02-icon | `SquareArrowDown02Icon` | Square Arrow Down02 Icon |
| square-arrow-down03-icon | `SquareArrowDown03Icon` | Square Arrow Down03 Icon |
| square-arrow-expand01-icon | `SquareArrowExpand01Icon` | Square Arrow Expand01 Icon |
| square-arrow-expand02-icon | `SquareArrowExpand02Icon` | Square Arrow Expand02 Icon |
| square-arrow-horizontal-icon | `SquareArrowHorizontalIcon` | Square Arrow Horizontal Icon |
| square-arrow-left-double-icon | `SquareArrowLeftDoubleIcon` | Square Arrow Left Double Icon |
| square-arrow-left-right-icon | `SquareArrowLeftRightIcon` | Square Arrow Left Right Icon |
| square-arrow-left01-icon | `SquareArrowLeft01Icon` | Square Arrow Left01 Icon |
| square-arrow-left02-icon | `SquareArrowLeft02Icon` | Square Arrow Left02 Icon |
| square-arrow-left03-icon | `SquareArrowLeft03Icon` | Square Arrow Left03 Icon |
| square-arrow-move-down-left-icon | `SquareArrowMoveDownLeftIcon` | Square Arrow Move Down Left Icon |
| square-arrow-move-down-right-icon | `SquareArrowMoveDownRightIcon` | Square Arrow Move Down Right Icon |
| square-arrow-move-left-down-icon | `SquareArrowMoveLeftDownIcon` | Square Arrow Move Left Down Icon |
| square-arrow-move-left-up-icon | `SquareArrowMoveLeftUpIcon` | Square Arrow Move Left Up Icon |
| square-arrow-move-right-down-icon | `SquareArrowMoveRightDownIcon` | Square Arrow Move Right Down Icon |
| square-arrow-move-right-up-icon | `SquareArrowMoveRightUpIcon` | Square Arrow Move Right Up Icon |
| square-arrow-reload01-icon | `SquareArrowReload01Icon` | Square Arrow Reload01 Icon |
| square-arrow-reload02-icon | `SquareArrowReload02Icon` | Square Arrow Reload02 Icon |
| square-arrow-right-double-icon | `SquareArrowRightDoubleIcon` | Square Arrow Right Double Icon |
| square-arrow-right01-icon | `SquareArrowRight01Icon` | Square Arrow Right01 Icon |
| square-arrow-right02-icon | `SquareArrowRight02Icon` | Square Arrow Right02 Icon |
| square-arrow-right03-icon | `SquareArrowRight03Icon` | Square Arrow Right03 Icon |
| square-arrow-shrink01-icon | `SquareArrowShrink01Icon` | Square Arrow Shrink01 Icon |
| square-arrow-shrink02-icon | `SquareArrowShrink02Icon` | Square Arrow Shrink02 Icon |
| square-arrow-up-double-icon | `SquareArrowUpDoubleIcon` | Square Arrow Up Double Icon |
| square-arrow-up-down-icon | `SquareArrowUpDownIcon` | Square Arrow Up Down Icon |
| square-arrow-up-left-icon | `SquareArrowUpLeftIcon` | Square Arrow Up Left Icon |
| square-arrow-up-right-icon | `SquareArrowUpRightIcon` | Square Arrow Up Right Icon |
| square-arrow-up01-icon | `SquareArrowUp01Icon` | Square Arrow Up01 Icon |
| square-arrow-up02-icon | `SquareArrowUp02Icon` | Square Arrow Up02 Icon |
| square-arrow-up03-icon | `SquareArrowUp03Icon` | Square Arrow Up03 Icon |
| square-arrow-vertical-icon | `SquareArrowVerticalIcon` | Square Arrow Vertical Icon |
| square-circle-icon | `SquareCircleIcon` | Square Circle Icon |
| square-icon | `SquareIcon` | Square Icon |
| square-lock-add01-icon | `SquareLockAdd01Icon` | Square Lock Add01 Icon |
| square-lock-add02-icon | `SquareLockAdd02Icon` | Square Lock Add02 Icon |
| square-lock-check01-icon | `SquareLockCheck01Icon` | Square Lock Check01 Icon |
| square-lock-check02-icon | `SquareLockCheck02Icon` | Square Lock Check02 Icon |
| square-lock-minus01-icon | `SquareLockMinus01Icon` | Square Lock Minus01 Icon |
| square-lock-minus02-icon | `SquareLockMinus02Icon` | Square Lock Minus02 Icon |
| square-lock-password-icon | `SquareLockPasswordIcon` | Square Lock Password Icon |
| square-lock-remove01-icon | `SquareLockRemove01Icon` | Square Lock Remove01 Icon |
| square-lock-remove02-icon | `SquareLockRemove02Icon` | Square Lock Remove02 Icon |
| square-lock01-icon | `SquareLock01Icon` | Square Lock01 Icon |
| square-lock02-icon | `SquareLock02Icon` | Square Lock02 Icon |
| square-root-square-icon | `SquareRootSquareIcon` | Square Root Square Icon |
| square-square-icon | `SquareSquareIcon` | Square Square Icon |
| square-unlock01-icon | `SquareUnlock01Icon` | Square Unlock01 Icon |
| square-unlock02-icon | `SquareUnlock02Icon` | Square Unlock02 Icon |
| square01-icon | `Square01Icon` | Square01 Icon |
| stack-star-icon | `StackStarIcon` | Stack Star Icon |
| stake-icon | `StakeIcon` | Stake Icon |
| stamp-icon | `StampIcon` | Stamp Icon |
| stamp01-icon | `Stamp01Icon` | Stamp01 Icon |
| stamp02-icon | `Stamp02Icon` | Stamp02 Icon |
| star-circle-icon | `StarCircleIcon` | Star Circle Icon |
| star-face-icon | `StarFaceIcon` | Star Face Icon |
| star-half-icon | `StarHalfIcon` | Star Half Icon |
| star-icon | `StarIcon` | Star Icon |
| star-off-icon | `StarOffIcon` | Star Off Icon |
| star-square-icon | `StarSquareIcon` | Star Square Icon |
| stars-icon | `StarsIcon` | Stars Icon |
| start-up01-icon | `StartUp01Icon` | Start Up01 Icon |
| start-up02-icon | `StartUp02Icon` | Start Up02 Icon |
| stationery-icon | `StationeryIcon` | Stationery Icon |
| steak-icon | `SteakIcon` | Steak Icon |
| steering-icon | `SteeringIcon` | Steering Icon |
| step-into-icon | `StepIntoIcon` | Step Into Icon |
| step-out-icon | `StepOutIcon` | Step Out Icon |
| step-over-icon | `StepOverIcon` | Step Over Icon |
| stethoscope-icon | `StethoscopeIcon` | Stethoscope Icon |
| stethoscope02-icon | `Stethoscope02Icon` | Stethoscope02 Icon |
| sticky-note01-icon | `StickyNote01Icon` | Sticky Note01 Icon |
| sticky-note02-icon | `StickyNote02Icon` | Sticky Note02 Icon |
| stop-icon | `StopIcon` | Stop Icon |
| stop-watch-icon | `StopWatchIcon` | Stop Watch Icon |
| store-add01-icon | `StoreAdd01Icon` | Store Add01 Icon |
| store-add02-icon | `StoreAdd02Icon` | Store Add02 Icon |
| store-location01-icon | `StoreLocation01Icon` | Store Location01 Icon |
| store-location02-icon | `StoreLocation02Icon` | Store Location02 Icon |
| store-remove01-icon | `StoreRemove01Icon` | Store Remove01 Icon |
| store-remove02-icon | `StoreRemove02Icon` | Store Remove02 Icon |
| store-verified01-icon | `StoreVerified01Icon` | Store Verified01 Icon |
| store-verified02-icon | `StoreVerified02Icon` | Store Verified02 Icon |
| store01-icon | `Store01Icon` | Store01 Icon |
| store02-icon | `Store02Icon` | Store02 Icon |
| store03-icon | `Store03Icon` | Store03 Icon |
| store04-icon | `Store04Icon` | Store04 Icon |
| straight-edge-icon | `StraightEdgeIcon` | Straight Edge Icon |
| strategy-icon | `StrategyIcon` | Strategy Icon |
| stroke-center-icon | `StrokeCenterIcon` | Stroke Center Icon |
| stroke-inside-icon | `StrokeInsideIcon` | Stroke Inside Icon |
| stroke-outside-icon | `StrokeOutsideIcon` | Stroke Outside Icon |
| structure-add-icon | `StructureAddIcon` | Structure Add Icon |
| structure-check-icon | `StructureCheckIcon` | Structure Check Icon |
| structure-fail-icon | `StructureFailIcon` | Structure Fail Icon |
| structure-folder-circle-icon | `StructureFolderCircleIcon` | Structure Folder Circle Icon |
| structure-folder-icon | `StructureFolderIcon` | Structure Folder Icon |
| structure01-icon | `Structure01Icon` | Structure01 Icon |
| structure02-icon | `Structure02Icon` | Structure02 Icon |
| structure03-icon | `Structure03Icon` | Structure03 Icon |
| structure04-icon | `Structure04Icon` | Structure04 Icon |
| structure05-icon | `Structure05Icon` | Structure05 Icon |
| student-card-icon | `StudentCardIcon` | Student Card Icon |
| study-desk-icon | `StudyDeskIcon` | Study Desk Icon |
| study-lamp-icon | `StudyLampIcon` | Study Lamp Icon |
| stumbleupon-icon | `StumbleuponIcon` | Stumbleupon Icon |
| submarine-icon | `SubmarineIcon` | Submarine Icon |
| submerge-icon | `SubmergeIcon` | Submerge Icon |
| subnode-add-icon | `SubnodeAddIcon` | Subnode Add Icon |
| subnode-delete-icon | `SubnodeDeleteIcon` | Subnode Delete Icon |
| subpoena-icon | `SubpoenaIcon` | Subpoena Icon |
| subtitle-icon | `SubtitleIcon` | Subtitle Icon |
| suit01-icon | `Suit01Icon` | Suit01 Icon |
| suit02-icon | `Suit02Icon` | Suit02 Icon |
| sujood-icon | `SujoodIcon` | Sujood Icon |
| summation-circle-icon | `SummationCircleIcon` | Summation Circle Icon |
| summation-square-icon | `SummationSquareIcon` | Summation Square Icon |
| summation01-icon | `Summation01Icon` | Summation01 Icon |
| summation02-icon | `Summation02Icon` | Summation02 Icon |
| sun-cloud-angled-rain-zap01-icon | `SunCloudAngledRainZap01Icon` | Sun Cloud Angled Rain Zap01 Icon |
| sun-cloud-angled-rain-zap02-icon | `SunCloudAngledRainZap02Icon` | Sun Cloud Angled Rain Zap02 Icon |
| sun-cloud-angled-rain01-icon | `SunCloudAngledRain01Icon` | Sun Cloud Angled Rain01 Icon |
| sun-cloud-angled-rain02-icon | `SunCloudAngledRain02Icon` | Sun Cloud Angled Rain02 Icon |
| sun-cloud-angled-zap01-icon | `SunCloudAngledZap01Icon` | Sun Cloud Angled Zap01 Icon |
| sun-cloud-angled-zap02-icon | `SunCloudAngledZap02Icon` | Sun Cloud Angled Zap02 Icon |
| sun-cloud-big-rain01-icon | `SunCloudBigRain01Icon` | Sun Cloud Big Rain01 Icon |
| sun-cloud-big-rain02-icon | `SunCloudBigRain02Icon` | Sun Cloud Big Rain02 Icon |
| sun-cloud-fast-wind01-icon | `SunCloudFastWind01Icon` | Sun Cloud Fast Wind01 Icon |
| sun-cloud-fast-wind02-icon | `SunCloudFastWind02Icon` | Sun Cloud Fast Wind02 Icon |
| sun-cloud-hailstone01-icon | `SunCloudHailstone01Icon` | Sun Cloud Hailstone01 Icon |
| sun-cloud-hailstone02-icon | `SunCloudHailstone02Icon` | Sun Cloud Hailstone02 Icon |
| sun-cloud-little-rain01-icon | `SunCloudLittleRain01Icon` | Sun Cloud Little Rain01 Icon |
| sun-cloud-little-rain02-icon | `SunCloudLittleRain02Icon` | Sun Cloud Little Rain02 Icon |
| sun-cloud-little-snow01-icon | `SunCloudLittleSnow01Icon` | Sun Cloud Little Snow01 Icon |
| sun-cloud-little-snow02-icon | `SunCloudLittleSnow02Icon` | Sun Cloud Little Snow02 Icon |
| sun-cloud-mid-rain01-icon | `SunCloudMidRain01Icon` | Sun Cloud Mid Rain01 Icon |
| sun-cloud-mid-rain02-icon | `SunCloudMidRain02Icon` | Sun Cloud Mid Rain02 Icon |
| sun-cloud-mid-snow01-icon | `SunCloudMidSnow01Icon` | Sun Cloud Mid Snow01 Icon |
| sun-cloud-mid-snow02-icon | `SunCloudMidSnow02Icon` | Sun Cloud Mid Snow02 Icon |
| sun-cloud-slow-wind01-icon | `SunCloudSlowWind01Icon` | Sun Cloud Slow Wind01 Icon |
| sun-cloud-slow-wind02-icon | `SunCloudSlowWind02Icon` | Sun Cloud Slow Wind02 Icon |
| sun-cloud-snow01-icon | `SunCloudSnow01Icon` | Sun Cloud Snow01 Icon |
| sun-cloud-snow02-icon | `SunCloudSnow02Icon` | Sun Cloud Snow02 Icon |
| sun-cloud01-icon | `SunCloud01Icon` | Sun Cloud01 Icon |
| sun-cloud02-icon | `SunCloud02Icon` | Sun Cloud02 Icon |
| sun01-icon | `Sun01Icon` | Sun01 Icon |
| sun02-icon | `Sun02Icon` | Sun02 Icon |
| sun03-icon | `Sun03Icon` | Sun03 Icon |
| sunglasses-icon | `SunglassesIcon` | Sunglasses Icon |
| sunrise-icon | `SunriseIcon` | Sunrise Icon |
| sunset-icon | `SunsetIcon` | Sunset Icon |
| super-mario-icon | `SuperMarioIcon` | Super Mario Icon |
| super-mario-toad-icon | `SuperMarioToadIcon` | Super Mario Toad Icon |
| surfboard-icon | `SurfboardIcon` | Surfboard Icon |
| surprise-icon | `SurpriseIcon` | Surprise Icon |
| sushi01-icon | `Sushi01Icon` | Sushi01 Icon |
| sushi02-icon | `Sushi02Icon` | Sushi02 Icon |
| sushi03-icon | `Sushi03Icon` | Sushi03 Icon |
| suspicious-icon | `SuspiciousIcon` | Suspicious Icon |
| sustainable-energy-icon | `SustainableEnergyIcon` | Sustainable Energy Icon |
| svg01-icon | `Svg01Icon` | Svg01 Icon |
| svg02-icon | `Svg02Icon` | Svg02 Icon |
| swarm-icon | `SwarmIcon` | Swarm Icon |
| swatch-icon | `SwatchIcon` | Swatch Icon |
| swimming-cap-icon | `SwimmingCapIcon` | Swimming Cap Icon |
| swimming-icon | `SwimmingIcon` | Swimming Icon |
| swipe-down01-icon | `SwipeDown01Icon` | Swipe Down01 Icon |
| swipe-down02-icon | `SwipeDown02Icon` | Swipe Down02 Icon |
| swipe-down03-icon | `SwipeDown03Icon` | Swipe Down03 Icon |
| swipe-down04-icon | `SwipeDown04Icon` | Swipe Down04 Icon |
| swipe-down05-icon | `SwipeDown05Icon` | Swipe Down05 Icon |
| swipe-down06-icon | `SwipeDown06Icon` | Swipe Down06 Icon |
| swipe-down07-icon | `SwipeDown07Icon` | Swipe Down07 Icon |
| swipe-down08-icon | `SwipeDown08Icon` | Swipe Down08 Icon |
| swipe-left01-icon | `SwipeLeft01Icon` | Swipe Left01 Icon |
| swipe-left02-icon | `SwipeLeft02Icon` | Swipe Left02 Icon |
| swipe-left03-icon | `SwipeLeft03Icon` | Swipe Left03 Icon |
| swipe-left04-icon | `SwipeLeft04Icon` | Swipe Left04 Icon |
| swipe-left05-icon | `SwipeLeft05Icon` | Swipe Left05 Icon |
| swipe-left06-icon | `SwipeLeft06Icon` | Swipe Left06 Icon |
| swipe-left07-icon | `SwipeLeft07Icon` | Swipe Left07 Icon |
| swipe-left08-icon | `SwipeLeft08Icon` | Swipe Left08 Icon |
| swipe-left09-icon | `SwipeLeft09Icon` | Swipe Left09 Icon |
| swipe-right01-icon | `SwipeRight01Icon` | Swipe Right01 Icon |
| swipe-right02-icon | `SwipeRight02Icon` | Swipe Right02 Icon |
| swipe-right03-icon | `SwipeRight03Icon` | Swipe Right03 Icon |
| swipe-right04-icon | `SwipeRight04Icon` | Swipe Right04 Icon |
| swipe-right05-icon | `SwipeRight05Icon` | Swipe Right05 Icon |
| swipe-right06-icon | `SwipeRight06Icon` | Swipe Right06 Icon |
| swipe-right07-icon | `SwipeRight07Icon` | Swipe Right07 Icon |
| swipe-right08-icon | `SwipeRight08Icon` | Swipe Right08 Icon |
| swipe-right09-icon | `SwipeRight09Icon` | Swipe Right09 Icon |
| swipe-up01-icon | `SwipeUp01Icon` | Swipe Up01 Icon |
| swipe-up02-icon | `SwipeUp02Icon` | Swipe Up02 Icon |
| swipe-up03-icon | `SwipeUp03Icon` | Swipe Up03 Icon |
| swipe-up04-icon | `SwipeUp04Icon` | Swipe Up04 Icon |
| swipe-up05-icon | `SwipeUp05Icon` | Swipe Up05 Icon |
| swipe-up06-icon | `SwipeUp06Icon` | Swipe Up06 Icon |
| swipe-up07-icon | `SwipeUp07Icon` | Swipe Up07 Icon |
| swipe-up08-icon | `SwipeUp08Icon` | Swipe Up08 Icon |
| sword01-icon | `Sword01Icon` | Sword01 Icon |
| sword02-icon | `Sword02Icon` | Sword02 Icon |
| sword03-icon | `Sword03Icon` | Sword03 Icon |
| system-update01-icon | `SystemUpdate01Icon` | System Update01 Icon |
| system-update02-icon | `SystemUpdate02Icon` | System Update02 Icon |
| t-shirt-icon | `TShirtIcon` | T Shirt Icon |
| table-lamp01-icon | `TableLamp01Icon` | Table Lamp01 Icon |
| table-lamp02-icon | `TableLamp02Icon` | Table Lamp02 Icon |
| table-round-icon | `TableRoundIcon` | Table Round Icon |
| table-tennis-bat-icon | `TableTennisBatIcon` | Table Tennis Bat Icon |
| table01-icon | `Table01Icon` | Table01 Icon |
| table02-icon | `Table02Icon` | Table02 Icon |
| table03-icon | `Table03Icon` | Table03 Icon |
| tablet-connected-bluetooth-icon | `TabletConnectedBluetoothIcon` | Tablet Connected Bluetooth Icon |
| tablet-connected-usb-icon | `TabletConnectedUsbIcon` | Tablet Connected Usb Icon |
| tablet-connected-wifi-icon | `TabletConnectedWifiIcon` | Tablet Connected Wifi Icon |
| tablet-pen-icon | `TabletPenIcon` | Tablet Pen Icon |
| tablet01-icon | `Tablet01Icon` | Tablet01 Icon |
| tablet02-icon | `Tablet02Icon` | Tablet02 Icon |
| taco01-icon | `Taco01Icon` | Taco01 Icon |
| taco02-icon | `Taco02Icon` | Taco02 Icon |
| tag01-icon | `Tag01Icon` | Tag01 Icon |
| tag02-icon | `Tag02Icon` | Tag02 Icon |
| tags-icon | `TagsIcon` | Tags Icon |
| taj-mahal-icon | `TajMahalIcon` | Taj Mahal Icon |
| tan-icon | `TanIcon` | Tan Icon |
| tank-top-icon | `TankTopIcon` | Tank Top Icon |
| tap01-icon | `Tap01Icon` | Tap01 Icon |
| tap02-icon | `Tap02Icon` | Tap02 Icon |
| tap03-icon | `Tap03Icon` | Tap03 Icon |
| tap04-icon | `Tap04Icon` | Tap04 Icon |
| tap05-icon | `Tap05Icon` | Tap05 Icon |
| tap06-icon | `Tap06Icon` | Tap06 Icon |
| tap07-icon | `Tap07Icon` | Tap07 Icon |
| tap08-icon | `Tap08Icon` | Tap08 Icon |
| tape-measure-icon | `TapeMeasureIcon` | Tape Measure Icon |
| target-dollar-icon | `TargetDollarIcon` | Target Dollar Icon |
| target01-icon | `Target01Icon` | Target01 Icon |
| target02-icon | `Target02Icon` | Target02 Icon |
| target03-icon | `Target03Icon` | Target03 Icon |
| tasbih-icon | `TasbihIcon` | Tasbih Icon |
| task-add01-icon | `TaskAdd01Icon` | Task Add01 Icon |
| task-add02-icon | `TaskAdd02Icon` | Task Add02 Icon |
| task-daily01-icon | `TaskDaily01Icon` | Task Daily01 Icon |
| task-daily02-icon | `TaskDaily02Icon` | Task Daily02 Icon |
| task-done01-icon | `TaskDone01Icon` | Task Done01 Icon |
| task-done02-icon | `TaskDone02Icon` | Task Done02 Icon |
| task-edit01-icon | `TaskEdit01Icon` | Task Edit01 Icon |
| task-edit02-icon | `TaskEdit02Icon` | Task Edit02 Icon |
| task-remove01-icon | `TaskRemove01Icon` | Task Remove01 Icon |
| task-remove02-icon | `TaskRemove02Icon` | Task Remove02 Icon |
| task01-icon | `Task01Icon` | Task01 Icon |
| task02-icon | `Task02Icon` | Task02 Icon |
| taxes-icon | `TaxesIcon` | Taxes Icon |
| taxi-icon | `TaxiIcon` | Taxi Icon |
| tea-icon | `TeaIcon` | Tea Icon |
| tea-pod-icon | `TeaPodIcon` | Tea Pod Icon |
| teacher-icon | `TeacherIcon` | Teacher Icon |
| teaching-icon | `TeachingIcon` | Teaching Icon |
| teamviewer-icon | `TeamviewerIcon` | Teamviewer Icon |
| telegram-icon | `TelegramIcon` | Telegram Icon |
| telephone-icon | `TelephoneIcon` | Telephone Icon |
| telescope01-icon | `Telescope01Icon` | Telescope01 Icon |
| telescope02-icon | `Telescope02Icon` | Telescope02 Icon |
| television-table-icon | `TelevisionTableIcon` | Television Table Icon |
| temperature-icon | `TemperatureIcon` | Temperature Icon |
| tennis-ball-icon | `TennisBallIcon` | Tennis Ball Icon |
| terrace-icon | `TerraceIcon` | Terrace Icon |
| test-tube-icon | `TestTubeIcon` | Test Tube Icon |
| test-tube01-icon | `TestTube01Icon` | Test Tube01 Icon |
| test-tube02-icon | `TestTube02Icon` | Test Tube02 Icon |
| test-tube03-icon | `TestTube03Icon` | Test Tube03 Icon |
| tetris-icon | `TetrisIcon` | Tetris Icon |
| text-align-center-icon | `TextAlignCenterIcon` | Text Align Center Icon |
| text-align-justify-center-icon | `TextAlignJustifyCenterIcon` | Text Align Justify Center Icon |
| text-align-justify-left-icon | `TextAlignJustifyLeftIcon` | Text Align Justify Left Icon |
| text-align-justify-right-icon | `TextAlignJustifyRightIcon` | Text Align Justify Right Icon |
| text-align-left-icon | `TextAlignLeftIcon` | Text Align Left Icon |
| text-align-left01-icon | `TextAlignLeft01Icon` | Text Align Left01 Icon |
| text-align-right-icon | `TextAlignRightIcon` | Text Align Right Icon |
| text-align-right01-icon | `TextAlignRight01Icon` | Text Align Right01 Icon |
| text-all-caps-icon | `TextAllCapsIcon` | Text All Caps Icon |
| text-bold-icon | `TextBoldIcon` | Text Bold Icon |
| text-centerline-center-top-icon | `TextCenterlineCenterTopIcon` | Text Centerline Center Top Icon |
| text-centerline-left-icon | `TextCenterlineLeftIcon` | Text Centerline Left Icon |
| text-centerline-middle-icon | `TextCenterlineMiddleIcon` | Text Centerline Middle Icon |
| text-centerline-right-icon | `TextCenterlineRightIcon` | Text Centerline Right Icon |
| text-circle-icon | `TextCircleIcon` | Text Circle Icon |
| text-color-icon | `TextColorIcon` | Text Color Icon |
| text-creation-icon | `TextCreationIcon` | Text Creation Icon |
| text-firstline-left-icon | `TextFirstlineLeftIcon` | Text Firstline Left Icon |
| text-firstline-right-icon | `TextFirstlineRightIcon` | Text Firstline Right Icon |
| text-font-icon | `TextFontIcon` | Text Font Icon |
| text-footnote-icon | `TextFootnoteIcon` | Text Footnote Icon |
| text-icon | `TextIcon` | Text Icon |
| text-indent-icon | `TextIndentIcon` | Text Indent Icon |
| text-indent-less-icon | `TextIndentLessIcon` | Text Indent Less Icon |
| text-indent-more-icon | `TextIndentMoreIcon` | Text Indent More Icon |
| text-indent01-icon | `TextIndent01Icon` | Text Indent01 Icon |
| text-italic-icon | `TextItalicIcon` | Text Italic Icon |
| text-kerning-icon | `TextKerningIcon` | Text Kerning Icon |
| text-number-sign-icon | `TextNumberSignIcon` | Text Number Sign Icon |
| text-selection-icon | `TextSelectionIcon` | Text Selection Icon |
| text-smallcaps-icon | `TextSmallcapsIcon` | Text Smallcaps Icon |
| text-square-icon | `TextSquareIcon` | Text Square Icon |
| text-strikethrough-icon | `TextStrikethroughIcon` | Text Strikethrough Icon |
| text-subscript-icon | `TextSubscriptIcon` | Text Subscript Icon |
| text-superscript-icon | `TextSuperscriptIcon` | Text Superscript Icon |
| text-tracking-icon | `TextTrackingIcon` | Text Tracking Icon |
| text-underline-icon | `TextUnderlineIcon` | Text Underline Icon |
| text-variable-front-icon | `TextVariableFrontIcon` | Text Variable Front Icon |
| text-vertical-alignment-icon | `TextVerticalAlignmentIcon` | Text Vertical Alignment Icon |
| text-wrap-icon | `TextWrapIcon` | Text Wrap Icon |
| the-prophets-mosque-icon | `TheProphetsMosqueIcon` | The Prophets Mosque Icon |
| thermometer-cold-icon | `ThermometerColdIcon` | Thermometer Cold Icon |
| thermometer-icon | `ThermometerIcon` | Thermometer Icon |
| thermometer-warm-icon | `ThermometerWarmIcon` | Thermometer Warm Icon |
| third-bracket-circle-icon | `ThirdBracketCircleIcon` | Third Bracket Circle Icon |
| third-bracket-icon | `ThirdBracketIcon` | Third Bracket Icon |
| third-bracket-square-icon | `ThirdBracketSquareIcon` | Third Bracket Square Icon |
| third-brecket-circle-icon | `ThirdBrecketCircleIcon` | Third Brecket Circle Icon |
| third-brecket-icon | `ThirdBrecketIcon` | Third Brecket Icon |
| third-brecket-square-icon | `ThirdBrecketSquareIcon` | Third Brecket Square Icon |
| threads-ellipse-icon | `ThreadsEllipseIcon` | Threads Ellipse Icon |
| threads-icon | `ThreadsIcon` | Threads Icon |
| threads-rectangle-icon | `ThreadsRectangleIcon` | Threads Rectangle Icon |
| three-d-move-icon | `ThreeDMoveIcon` | Three D Move Icon |
| three-d-rotate-icon | `ThreeDRotateIcon` | Three D Rotate Icon |
| three-d-scale-icon | `ThreeDScaleIcon` | Three D Scale Icon |
| three-d-view-icon | `ThreeDViewIcon` | Three D View Icon |
| three-finger01-icon | `ThreeFinger01Icon` | Three Finger01 Icon |
| three-finger02-icon | `ThreeFinger02Icon` | Three Finger02 Icon |
| three-finger03-icon | `ThreeFinger03Icon` | Three Finger03 Icon |
| three-finger04-icon | `ThreeFinger04Icon` | Three Finger04 Icon |
| three-finger05-icon | `ThreeFinger05Icon` | Three Finger05 Icon |
| thumbs-down-ellipse-icon | `ThumbsDownEllipseIcon` | Thumbs Down Ellipse Icon |
| thumbs-down-icon | `ThumbsDownIcon` | Thumbs Down Icon |
| thumbs-down-rectangle-icon | `ThumbsDownRectangleIcon` | Thumbs Down Rectangle Icon |
| thumbs-up-down-icon | `ThumbsUpDownIcon` | Thumbs Up Down Icon |
| thumbs-up-ellipse-icon | `ThumbsUpEllipseIcon` | Thumbs Up Ellipse Icon |
| thumbs-up-icon | `ThumbsUpIcon` | Thumbs Up Icon |
| thumbs-up-rectangle-icon | `ThumbsUpRectangleIcon` | Thumbs Up Rectangle Icon |
| tic-tac-toe-icon | `TicTacToeIcon` | Tic Tac Toe Icon |
| tick-double01-icon | `TickDouble01Icon` | Tick Double01 Icon |
| tick-double02-icon | `TickDouble02Icon` | Tick Double02 Icon |
| tick-double03-icon | `TickDouble03Icon` | Tick Double03 Icon |
| tick-double04-icon | `TickDouble04Icon` | Tick Double04 Icon |
| tick01-icon | `Tick01Icon` | Tick01 Icon |
| tick02-icon | `Tick02Icon` | Tick02 Icon |
| tick03-icon | `Tick03Icon` | Tick03 Icon |
| tick04-icon | `Tick04Icon` | Tick04 Icon |
| ticket-star-icon | `TicketStarIcon` | Ticket Star Icon |
| ticket01-icon | `Ticket01Icon` | Ticket01 Icon |
| ticket02-icon | `Ticket02Icon` | Ticket02 Icon |
| ticket03-icon | `Ticket03Icon` | Ticket03 Icon |
| tie-icon | `TieIcon` | Tie Icon |
| tiktok-icon | `TiktokIcon` | Tiktok Icon |
| time-half-pass-icon | `TimeHalfPassIcon` | Time Half Pass Icon |
| time-management-circle-icon | `TimeManagementCircleIcon` | Time Management Circle Icon |
| time-management-icon | `TimeManagementIcon` | Time Management Icon |
| time-quarter-icon | `TimeQuarterIcon` | Time Quarter Icon |
| time-quarter-pass-icon | `TimeQuarterPassIcon` | Time Quarter Pass Icon |
| time-schedule-icon | `TimeScheduleIcon` | Time Schedule Icon |
| time-setting01-icon | `TimeSetting01Icon` | Time Setting01 Icon |
| time-setting02-icon | `TimeSetting02Icon` | Time Setting02 Icon |
| time-setting03-icon | `TimeSetting03Icon` | Time Setting03 Icon |
| time01-icon | `Time01Icon` | Time01 Icon |
| time02-icon | `Time02Icon` | Time02 Icon |
| time03-icon | `Time03Icon` | Time03 Icon |
| time04-icon | `Time04Icon` | Time04 Icon |
| timer01-icon | `Timer01Icon` | Timer01 Icon |
| timer02-icon | `Timer02Icon` | Timer02 Icon |
| tinder-icon | `TinderIcon` | Tinder Icon |
| tinder-square-icon | `TinderSquareIcon` | Tinder Square Icon |
| tired01-icon | `Tired01Icon` | Tired01 Icon |
| tired02-icon | `Tired02Icon` | Tired02 Icon |
| tissue-paper-icon | `TissuePaperIcon` | Tissue Paper Icon |
| toggle-off-icon | `ToggleOffIcon` | Toggle Off Icon |
| toggle-on-icon | `ToggleOnIcon` | Toggle On Icon |
| toilet01-icon | `Toilet01Icon` | Toilet01 Icon |
| toilet02-icon | `Toilet02Icon` | Toilet02 Icon |
| tongue-icon | `TongueIcon` | Tongue Icon |
| tongue-wink-left-icon | `TongueWinkLeftIcon` | Tongue Wink Left Icon |
| tongue-wink-right-icon | `TongueWinkRightIcon` | Tongue Wink Right Icon |
| tongue01-icon | `Tongue01Icon` | Tongue01 Icon |
| tornado01-icon | `Tornado01Icon` | Tornado01 Icon |
| tornado02-icon | `Tornado02Icon` | Tornado02 Icon |
| torri-gate-icon | `TorriGateIcon` | Torri Gate Icon |
| touch-interaction01-icon | `TouchInteraction01Icon` | Touch Interaction01 Icon |
| touch-interaction02-icon | `TouchInteraction02Icon` | Touch Interaction02 Icon |
| touch-interaction03-icon | `TouchInteraction03Icon` | Touch Interaction03 Icon |
| touch-interaction04-icon | `TouchInteraction04Icon` | Touch Interaction04 Icon |
| touch-locked01-icon | `TouchLocked01Icon` | Touch Locked01 Icon |
| touch-locked02-icon | `TouchLocked02Icon` | Touch Locked02 Icon |
| touch-locked03-icon | `TouchLocked03Icon` | Touch Locked03 Icon |
| touch-locked04-icon | `TouchLocked04Icon` | Touch Locked04 Icon |
| touch01-icon | `Touch01Icon` | Touch01 Icon |
| touch02-icon | `Touch02Icon` | Touch02 Icon |
| touch03-icon | `Touch03Icon` | Touch03 Icon |
| touch04-icon | `Touch04Icon` | Touch04 Icon |
| touch05-icon | `Touch05Icon` | Touch05 Icon |
| touch06-icon | `Touch06Icon` | Touch06 Icon |
| touch07-icon | `Touch07Icon` | Touch07 Icon |
| touch08-icon | `Touch08Icon` | Touch08 Icon |
| touch09-icon | `Touch09Icon` | Touch09 Icon |
| touch10-icon | `Touch10Icon` | Touch10 Icon |
| touchpad01-icon | `Touchpad01Icon` | Touchpad01 Icon |
| touchpad02-icon | `Touchpad02Icon` | Touchpad02 Icon |
| touchpad03-icon | `Touchpad03Icon` | Touchpad03 Icon |
| touchpad04-icon | `Touchpad04Icon` | Touchpad04 Icon |
| tow-truck-icon | `TowTruckIcon` | Tow Truck Icon |
| towels-icon | `TowelsIcon` | Towels Icon |
| toy-train-icon | `ToyTrainIcon` | Toy Train Icon |
| tractor-icon | `TractorIcon` | Tractor Icon |
| trade-mark-icon | `TradeMarkIcon` | Trade Mark Icon |
| trademark-icon | `TrademarkIcon` | Trademark Icon |
| traffic-incident-icon | `TrafficIncidentIcon` | Traffic Incident Icon |
| traffic-light-icon | `TrafficLightIcon` | Traffic Light Icon |
| train01-icon | `Train01Icon` | Train01 Icon |
| train02-icon | `Train02Icon` | Train02 Icon |
| tram-icon | `TramIcon` | Tram Icon |
| trampoline-icon | `TrampolineIcon` | Trampoline Icon |
| transaction-icon | `TransactionIcon` | Transaction Icon |
| transition-bottom-icon | `TransitionBottomIcon` | Transition Bottom Icon |
| transition-left-icon | `TransitionLeftIcon` | Transition Left Icon |
| transition-right-icon | `TransitionRightIcon` | Transition Right Icon |
| transition-top-icon | `TransitionTopIcon` | Transition Top Icon |
| translate-icon | `TranslateIcon` | Translate Icon |
| translation-icon | `TranslationIcon` | Translation Icon |
| transmission-icon | `TransmissionIcon` | Transmission Icon |
| transparency-icon | `TransparencyIcon` | Transparency Icon |
| trapezoid-line-horizontal-icon | `TrapezoidLineHorizontalIcon` | Trapezoid Line Horizontal Icon |
| trapezoid-line-vertical-icon | `TrapezoidLineVerticalIcon` | Trapezoid Line Vertical Icon |
| treadmill01-icon | `Treadmill01Icon` | Treadmill01 Icon |
| treadmill02-icon | `Treadmill02Icon` | Treadmill02 Icon |
| treatment-icon | `TreatmentIcon` | Treatment Icon |
| trello-icon | `TrelloIcon` | Trello Icon |
| triangle-icon | `TriangleIcon` | Triangle Icon |
| triangle01-icon | `Triangle01Icon` | Triangle01 Icon |
| triangle02-icon | `Triangle02Icon` | Triangle02 Icon |
| triangle03-icon | `Triangle03Icon` | Triangle03 Icon |
| trolley01-icon | `Trolley01Icon` | Trolley01 Icon |
| trolley02-icon | `Trolley02Icon` | Trolley02 Icon |
| tropical-storm-icon | `TropicalStormIcon` | Tropical Storm Icon |
| tropical-storm-tracks-icon | `TropicalStormTracksIcon` | Tropical Storm Tracks Icon |
| tropical-storm-tracks01-icon | `TropicalStormTracks01Icon` | Tropical Storm Tracks01 Icon |
| tropical-storm-tracks02-icon | `TropicalStormTracks02Icon` | Tropical Storm Tracks02 Icon |
| truck-delivery-icon | `TruckDeliveryIcon` | Truck Delivery Icon |
| truck-icon | `TruckIcon` | Truck Icon |
| truck-monster-icon | `TruckMonsterIcon` | Truck Monster Icon |
| truck-return-icon | `TruckReturnIcon` | Truck Return Icon |
| trulli-icon | `TrulliIcon` | Trulli Icon |
| tsunami-icon | `TsunamiIcon` | Tsunami Icon |
| tumblr-icon | `TumblrIcon` | Tumblr Icon |
| turtle-neck-icon | `TurtleNeckIcon` | Turtle Neck Icon |
| tv-fix-icon | `TvFixIcon` | Tv Fix Icon |
| tv-issue-icon | `TvIssueIcon` | Tv Issue Icon |
| tv-smart-icon | `TvSmartIcon` | Tv Smart Icon |
| tv01-icon | `Tv01Icon` | Tv01 Icon |
| tv02-icon | `Tv02Icon` | Tv02 Icon |
| twin-tower-icon | `TwinTowerIcon` | Twin Tower Icon |
| twitch-icon | `TwitchIcon` | Twitch Icon |
| twitter-icon | `TwitterIcon` | Twitter Icon |
| twitter-square-icon | `TwitterSquareIcon` | Twitter Square Icon |
| two-finger01-icon | `TwoFinger01Icon` | Two Finger01 Icon |
| two-finger02-icon | `TwoFinger02Icon` | Two Finger02 Icon |
| two-finger03-icon | `TwoFinger03Icon` | Two Finger03 Icon |
| two-finger04-icon | `TwoFinger04Icon` | Two Finger04 Icon |
| two-finger05-icon | `TwoFinger05Icon` | Two Finger05 Icon |
| txt01-icon | `Txt01Icon` | Txt01 Icon |
| txt02-icon | `Txt02Icon` | Txt02 Icon |
| type-cursor-icon | `TypeCursorIcon` | Type Cursor Icon |
| typescript01-icon | `Typescript01Icon` | Typescript01 Icon |
| typescript02-icon | `Typescript02Icon` | Typescript02 Icon |
| typescript03-icon | `Typescript03Icon` | Typescript03 Icon |
| uber-icon | `UberIcon` | Uber Icon |
| ufo-icon | `UfoIcon` | Ufo Icon |
| ufo01-icon | `Ufo01Icon` | Ufo01 Icon |
| umbrella-dollar-icon | `UmbrellaDollarIcon` | Umbrella Dollar Icon |
| umbrella-icon | `UmbrellaIcon` | Umbrella Icon |
| unamused-icon | `UnamusedIcon` | Unamused Icon |
| unavailable-icon | `UnavailableIcon` | Unavailable Icon |
| underpants01-icon | `Underpants01Icon` | Underpants01 Icon |
| underpants02-icon | `Underpants02Icon` | Underpants02 Icon |
| underpants03-icon | `Underpants03Icon` | Underpants03 Icon |
| unfold-less-icon | `UnfoldLessIcon` | Unfold Less Icon |
| unfold-more-icon | `UnfoldMoreIcon` | Unfold More Icon |
| ungroup-items-icon | `UngroupItemsIcon` | Ungroup Items Icon |
| ungroup-layers-icon | `UngroupLayersIcon` | Ungroup Layers Icon |
| unhappy-icon | `UnhappyIcon` | Unhappy Icon |
| university-icon | `UniversityIcon` | University Icon |
| unlink01-icon | `Unlink01Icon` | Unlink01 Icon |
| unlink02-icon | `Unlink02Icon` | Unlink02 Icon |
| unlink03-icon | `Unlink03Icon` | Unlink03 Icon |
| unlink04-icon | `Unlink04Icon` | Unlink04 Icon |
| unlink05-icon | `Unlink05Icon` | Unlink05 Icon |
| unlink06-icon | `Unlink06Icon` | Unlink06 Icon |
| upload-circle01-icon | `UploadCircle01Icon` | Upload Circle01 Icon |
| upload-circle02-icon | `UploadCircle02Icon` | Upload Circle02 Icon |
| upload-square01-icon | `UploadSquare01Icon` | Upload Square01 Icon |
| upload-square02-icon | `UploadSquare02Icon` | Upload Square02 Icon |
| upload01-icon | `Upload01Icon` | Upload01 Icon |
| upload02-icon | `Upload02Icon` | Upload02 Icon |
| upload03-icon | `Upload03Icon` | Upload03 Icon |
| upload04-icon | `Upload04Icon` | Upload04 Icon |
| upload05-icon | `Upload05Icon` | Upload05 Icon |
| upwork-icon | `UpworkIcon` | Upwork Icon |
| usb-bugs-icon | `UsbBugsIcon` | Usb Bugs Icon |
| usb-connected01-icon | `UsbConnected01Icon` | Usb Connected01 Icon |
| usb-connected02-icon | `UsbConnected02Icon` | Usb Connected02 Icon |
| usb-connected03-icon | `UsbConnected03Icon` | Usb Connected03 Icon |
| usb-error-icon | `UsbErrorIcon` | Usb Error Icon |
| usb-icon | `UsbIcon` | Usb Icon |
| usb-memory01-icon | `UsbMemory01Icon` | Usb Memory01 Icon |
| usb-memory02-icon | `UsbMemory02Icon` | Usb Memory02 Icon |
| usb-not-connected01-icon | `UsbNotConnected01Icon` | Usb Not Connected01 Icon |
| usb-not-connected02-icon | `UsbNotConnected02Icon` | Usb Not Connected02 Icon |
| user-account-icon | `UserAccountIcon` | User Account Icon |
| user-add01-icon | `UserAdd01Icon` | User Add01 Icon |
| user-add02-icon | `UserAdd02Icon` | User Add02 Icon |
| user-arrow-left-right-icon | `UserArrowLeftRightIcon` | User Arrow Left Right Icon |
| user-block01-icon | `UserBlock01Icon` | User Block01 Icon |
| user-block02-icon | `UserBlock02Icon` | User Block02 Icon |
| user-check01-icon | `UserCheck01Icon` | User Check01 Icon |
| user-check02-icon | `UserCheck02Icon` | User Check02 Icon |
| user-circle-icon | `UserCircleIcon` | User Circle Icon |
| user-circle02-icon | `UserCircle02Icon` | User Circle02 Icon |
| user-edit01-icon | `UserEdit01Icon` | User Edit01 Icon |
| user-full-view-icon | `UserFullViewIcon` | User Full View Icon |
| user-group-icon | `UserGroupIcon` | User Group Icon |
| user-icon | `UserIcon` | User Icon |
| user-id-verification-icon | `UserIdVerificationIcon` | User Id Verification Icon |
| user-list-icon | `UserListIcon` | User List Icon |
| user-lock01-icon | `UserLock01Icon` | User Lock01 Icon |
| user-lock02-icon | `UserLock02Icon` | User Lock02 Icon |
| user-love01-icon | `UserLove01Icon` | User Love01 Icon |
| user-love02-icon | `UserLove02Icon` | User Love02 Icon |
| user-minus01-icon | `UserMinus01Icon` | User Minus01 Icon |
| user-minus02-icon | `UserMinus02Icon` | User Minus02 Icon |
| user-multiple-icon | `UserMultipleIcon` | User Multiple Icon |
| user-multiple02-icon | `UserMultiple02Icon` | User Multiple02 Icon |
| user-question01-icon | `UserQuestion01Icon` | User Question01 Icon |
| user-question02-icon | `UserQuestion02Icon` | User Question02 Icon |
| user-remove01-icon | `UserRemove01Icon` | User Remove01 Icon |
| user-remove02-icon | `UserRemove02Icon` | User Remove02 Icon |
| user-roadside-icon | `UserRoadsideIcon` | User Roadside Icon |
| user-search01-icon | `UserSearch01Icon` | User Search01 Icon |
| user-search02-icon | `UserSearch02Icon` | User Search02 Icon |
| user-settings01-icon | `UserSettings01Icon` | User Settings01 Icon |
| user-settings02-icon | `UserSettings02Icon` | User Settings02 Icon |
| user-sharing-icon | `UserSharingIcon` | User Sharing Icon |
| user-shield01-icon | `UserShield01Icon` | User Shield01 Icon |
| user-shield02-icon | `UserShield02Icon` | User Shield02 Icon |
| user-square-icon | `UserSquareIcon` | User Square Icon |
| user-star01-icon | `UserStar01Icon` | User Star01 Icon |
| user-star02-icon | `UserStar02Icon` | User Star02 Icon |
| user-status-icon | `UserStatusIcon` | User Status Icon |
| user-story-icon | `UserStoryIcon` | User Story Icon |
| user-switch-icon | `UserSwitchIcon` | User Switch Icon |
| user-unlock01-icon | `UserUnlock01Icon` | User Unlock01 Icon |
| user-unlock02-icon | `UserUnlock02Icon` | User Unlock02 Icon |
| uv01-icon | `Uv01Icon` | Uv01 Icon |
| uv02-icon | `Uv02Icon` | Uv02 Icon |
| uv03-icon | `Uv03Icon` | Uv03 Icon |
| vaccine-icon | `VaccineIcon` | Vaccine Icon |
| validation-approval-icon | `ValidationApprovalIcon` | Validation Approval Icon |
| validation-icon | `ValidationIcon` | Validation Icon |
| van-icon | `VanIcon` | Van Icon |
| variable-icon | `VariableIcon` | Variable Icon |
| vegetarian-food-icon | `VegetarianFoodIcon` | Vegetarian Food Icon |
| vertical-resize-icon | `VerticalResizeIcon` | Vertical Resize Icon |
| vertical-scroll-point-icon | `VerticalScrollPointIcon` | Vertical Scroll Point Icon |
| vest-icon | `VestIcon` | Vest Icon |
| victory-finger01-icon | `VictoryFinger01Icon` | Victory Finger01 Icon |
| victory-finger02-icon | `VictoryFinger02Icon` | Victory Finger02 Icon |
| victory-finger03-icon | `VictoryFinger03Icon` | Victory Finger03 Icon |
| video-console-icon | `VideoConsoleIcon` | Video Console Icon |
| video-off-icon | `VideoOffIcon` | Video Off Icon |
| video-replay-icon | `VideoReplayIcon` | Video Replay Icon |
| video01-icon | `Video01Icon` | Video01 Icon |
| video02-icon | `Video02Icon` | Video02 Icon |
| view-icon | `ViewIcon` | View Icon |
| view-off-icon | `ViewOffIcon` | View Off Icon |
| vimeo-icon | `VimeoIcon` | Vimeo Icon |
| vine-icon | `VineIcon` | Vine Icon |
| vine-square-icon | `VineSquareIcon` | Vine Square Icon |
| vintage-clock-icon | `VintageClockIcon` | Vintage Clock Icon |
| virtual-reality-vr01-icon | `VirtualRealityVr01Icon` | Virtual Reality Vr01 Icon |
| virtual-reality-vr02-icon | `VirtualRealityVr02Icon` | Virtual Reality Vr02 Icon |
| vision-icon | `VisionIcon` | Vision Icon |
| vk-icon | `VkIcon` | Vk Icon |
| vk-square-icon | `VkSquareIcon` | Vk Square Icon |
| voice-icon | `VoiceIcon` | Voice Icon |
| voice-id-icon | `VoiceIdIcon` | Voice Id Icon |
| volleyball-icon | `VolleyballIcon` | Volleyball Icon |
| volume-high-icon | `VolumeHighIcon` | Volume High Icon |
| volume-low-icon | `VolumeLowIcon` | Volume Low Icon |
| volume-minus-icon | `VolumeMinusIcon` | Volume Minus Icon |
| volume-mute01-icon | `VolumeMute01Icon` | Volume Mute01 Icon |
| volume-mute02-icon | `VolumeMute02Icon` | Volume Mute02 Icon |
| volume-off-icon | `VolumeOffIcon` | Volume Off Icon |
| volume-up-icon | `VolumeUpIcon` | Volume Up Icon |
| vomiting-icon | `VomitingIcon` | Vomiting Icon |
| voucher-icon | `VoucherIcon` | Voucher Icon |
| vr-glasses-icon | `VrGlassesIcon` | Vr Glasses Icon |
| vr-icon | `VrIcon` | Vr Icon |
| vynil01-icon | `Vynil01Icon` | Vynil01 Icon |
| vynil02-icon | `Vynil02Icon` | Vynil02 Icon |
| vynil03-icon | `Vynil03Icon` | Vynil03 Icon |
| wall-lamp-icon | `WallLampIcon` | Wall Lamp Icon |
| wallet-add01-icon | `WalletAdd01Icon` | Wallet Add01 Icon |
| wallet-add02-icon | `WalletAdd02Icon` | Wallet Add02 Icon |
| wallet-done01-icon | `WalletDone01Icon` | Wallet Done01 Icon |
| wallet-done02-icon | `WalletDone02Icon` | Wallet Done02 Icon |
| wallet-not-found01-icon | `WalletNotFound01Icon` | Wallet Not Found01 Icon |
| wallet-not-found02-icon | `WalletNotFound02Icon` | Wallet Not Found02 Icon |
| wallet-remove01-icon | `WalletRemove01Icon` | Wallet Remove01 Icon |
| wallet-remove02-icon | `WalletRemove02Icon` | Wallet Remove02 Icon |
| wallet01-icon | `Wallet01Icon` | Wallet01 Icon |
| wallet02-icon | `Wallet02Icon` | Wallet02 Icon |
| wallet03-icon | `Wallet03Icon` | Wallet03 Icon |
| wanted-icon | `WantedIcon` | Wanted Icon |
| wardrobe01-icon | `Wardrobe01Icon` | Wardrobe01 Icon |
| wardrobe02-icon | `Wardrobe02Icon` | Wardrobe02 Icon |
| wardrobe03-icon | `Wardrobe03Icon` | Wardrobe03 Icon |
| wardrobe04-icon | `Wardrobe04Icon` | Wardrobe04 Icon |
| washington-monument-icon | `WashingtonMonumentIcon` | Washington Monument Icon |
| waste-icon | `WasteIcon` | Waste Icon |
| waste-restore-icon | `WasteRestoreIcon` | Waste Restore Icon |
| watch01-icon | `Watch01Icon` | Watch01 Icon |
| watch02-icon | `Watch02Icon` | Watch02 Icon |
| water-energy-icon | `WaterEnergyIcon` | Water Energy Icon |
| water-polo-icon | `WaterPoloIcon` | Water Polo Icon |
| water-pump-icon | `WaterPumpIcon` | Water Pump Icon |
| waterfall-down01-icon | `WaterfallDown01Icon` | Waterfall Down01 Icon |
| waterfall-down03-icon | `WaterfallDown03Icon` | Waterfall Down03 Icon |
| waterfall-up01-icon | `WaterfallUp01Icon` | Waterfall Up01 Icon |
| waterfall-up02-icon | `WaterfallUp02Icon` | Waterfall Up02 Icon |
| watermelon-icon | `WatermelonIcon` | Watermelon Icon |
| wattpad-icon | `WattpadIcon` | Wattpad Icon |
| wattpad-square-icon | `WattpadSquareIcon` | Wattpad Square Icon |
| waving-hand01-icon | `WavingHand01Icon` | Waving Hand01 Icon |
| waving-hand02-icon | `WavingHand02Icon` | Waving Hand02 Icon |
| waze-icon | `WazeIcon` | Waze Icon |
| web-design01-icon | `WebDesign01Icon` | Web Design01 Icon |
| web-design02-icon | `WebDesign02Icon` | Web Design02 Icon |
| web-programming-icon | `WebProgrammingIcon` | Web Programming Icon |
| web-protection-icon | `WebProtectionIcon` | Web Protection Icon |
| web-security-icon | `WebSecurityIcon` | Web Security Icon |
| web-validation-icon | `WebValidationIcon` | Web Validation Icon |
| webflow-ellipse-icon | `WebflowEllipseIcon` | Webflow Ellipse Icon |
| webflow-icon | `WebflowIcon` | Webflow Icon |
| webflow-rectangle-icon | `WebflowRectangleIcon` | Webflow Rectangle Icon |
| wechat-icon | `WechatIcon` | Wechat Icon |
| weight-scale-icon | `WeightScaleIcon` | Weight Scale Icon |
| weight-scale01-icon | `WeightScale01Icon` | Weight Scale01 Icon |
| wellness-icon | `WellnessIcon` | Wellness Icon |
| whatsapp-business-icon | `WhatsappBusinessIcon` | Whatsapp Business Icon |
| whatsapp-icon | `WhatsappIcon` | Whatsapp Icon |
| wheelchair-icon | `WheelchairIcon` | Wheelchair Icon |
| whisk-icon | `WhiskIcon` | Whisk Icon |
| whistle-icon | `WhistleIcon` | Whistle Icon |
| wifi-circle-icon | `WifiCircleIcon` | Wifi Circle Icon |
| wifi-connected01-icon | `WifiConnected01Icon` | Wifi Connected01 Icon |
| wifi-connected02-icon | `WifiConnected02Icon` | Wifi Connected02 Icon |
| wifi-connected03-icon | `WifiConnected03Icon` | Wifi Connected03 Icon |
| wifi-disconnected01-icon | `WifiDisconnected01Icon` | Wifi Disconnected01 Icon |
| wifi-disconnected02-icon | `WifiDisconnected02Icon` | Wifi Disconnected02 Icon |
| wifi-disconnected03-icon | `WifiDisconnected03Icon` | Wifi Disconnected03 Icon |
| wifi-disconnected04-icon | `WifiDisconnected04Icon` | Wifi Disconnected04 Icon |
| wifi-error01-icon | `WifiError01Icon` | Wifi Error01 Icon |
| wifi-error02-icon | `WifiError02Icon` | Wifi Error02 Icon |
| wifi-full-signal-icon | `WifiFullSignalIcon` | Wifi Full Signal Icon |
| wifi-location-icon | `WifiLocationIcon` | Wifi Location Icon |
| wifi-lock-icon | `WifiLockIcon` | Wifi Lock Icon |
| wifi-low-signal-icon | `WifiLowSignalIcon` | Wifi Low Signal Icon |
| wifi-medium-signal-icon | `WifiMediumSignalIcon` | Wifi Medium Signal Icon |
| wifi-no-signal-icon | `WifiNoSignalIcon` | Wifi No Signal Icon |
| wifi-off01-icon | `WifiOff01Icon` | Wifi Off01 Icon |
| wifi-off02-icon | `WifiOff02Icon` | Wifi Off02 Icon |
| wifi-square-icon | `WifiSquareIcon` | Wifi Square Icon |
| wifi-unlock-icon | `WifiUnlockIcon` | Wifi Unlock Icon |
| wifi01-icon | `Wifi01Icon` | Wifi01 Icon |
| wifi02-icon | `Wifi02Icon` | Wifi02 Icon |
| wikipedia-icon | `WikipediaIcon` | Wikipedia Icon |
| wind-power-icon | `WindPowerIcon` | Wind Power Icon |
| wind-power01-icon | `WindPower01Icon` | Wind Power01 Icon |
| wind-power02-icon | `WindPower02Icon` | Wind Power02 Icon |
| wind-power03-icon | `WindPower03Icon` | Wind Power03 Icon |
| wind-surf-icon | `WindSurfIcon` | Wind Surf Icon |
| wind-turbine-icon | `WindTurbineIcon` | Wind Turbine Icon |
| wink-icon | `WinkIcon` | Wink Icon |
| winking-icon | `WinkingIcon` | Winking Icon |
| wireless-cloud-access-icon | `WirelessCloudAccessIcon` | Wireless Cloud Access Icon |
| wireless-icon | `WirelessIcon` | Wireless Icon |
| wise-icon | `WiseIcon` | Wise Icon |
| wordpress-icon | `WordpressIcon` | Wordpress Icon |
| work-alert-icon | `WorkAlertIcon` | Work Alert Icon |
| work-history-icon | `WorkHistoryIcon` | Work History Icon |
| work-update-icon | `WorkUpdateIcon` | Work Update Icon |
| workflow-circle01-icon | `WorkflowCircle01Icon` | Workflow Circle01 Icon |
| workflow-circle02-icon | `WorkflowCircle02Icon` | Workflow Circle02 Icon |
| workflow-circle03-icon | `WorkflowCircle03Icon` | Workflow Circle03 Icon |
| workflow-circle04-icon | `WorkflowCircle04Icon` | Workflow Circle04 Icon |
| workflow-circle05-icon | `WorkflowCircle05Icon` | Workflow Circle05 Icon |
| workflow-circle06-icon | `WorkflowCircle06Icon` | Workflow Circle06 Icon |
| workflow-square01-icon | `WorkflowSquare01Icon` | Workflow Square01 Icon |
| workflow-square02-icon | `WorkflowSquare02Icon` | Workflow Square02 Icon |
| workflow-square03-icon | `WorkflowSquare03Icon` | Workflow Square03 Icon |
| workflow-square04-icon | `WorkflowSquare04Icon` | Workflow Square04 Icon |
| workflow-square05-icon | `WorkflowSquare05Icon` | Workflow Square05 Icon |
| workflow-square06-icon | `WorkflowSquare06Icon` | Workflow Square06 Icon |
| workflow-square07-icon | `WorkflowSquare07Icon` | Workflow Square07 Icon |
| workflow-square08-icon | `WorkflowSquare08Icon` | Workflow Square08 Icon |
| workflow-square09-icon | `WorkflowSquare09Icon` | Workflow Square09 Icon |
| workflow-square10-icon | `WorkflowSquare10Icon` | Workflow Square10 Icon |
| workout-battle-ropes-icon | `WorkoutBattleRopesIcon` | Workout Battle Ropes Icon |
| workout-gymnastics-icon | `WorkoutGymnasticsIcon` | Workout Gymnastics Icon |
| workout-kicking-icon | `WorkoutKickingIcon` | Workout Kicking Icon |
| workout-run-icon | `WorkoutRunIcon` | Workout Run Icon |
| workout-sport-icon | `WorkoutSportIcon` | Workout Sport Icon |
| workout-squats-icon | `WorkoutSquatsIcon` | Workout Squats Icon |
| workout-stretching-icon | `WorkoutStretchingIcon` | Workout Stretching Icon |
| workout-warm-up-icon | `WorkoutWarmUpIcon` | Workout Warm Up Icon |
| worry-icon | `WorryIcon` | Worry Icon |
| wps-office-icon | `WpsOfficeIcon` | Wps Office Icon |
| wps-office-rectangle-icon | `WpsOfficeRectangleIcon` | Wps Office Rectangle Icon |
| wrench01-icon | `Wrench01Icon` | Wrench01 Icon |
| wrench02-icon | `Wrench02Icon` | Wrench02 Icon |
| wudu-icon | `WuduIcon` | Wudu Icon |
| x-ray-icon | `XRayIcon` | X Ray Icon |
| x-variable-circle-icon | `XVariableCircleIcon` | X Variable Circle Icon |
| x-variable-icon | `XVariableIcon` | X Variable Icon |
| x-variable-square-icon | `XVariableSquareIcon` | X Variable Square Icon |
| xing-icon | `XingIcon` | Xing Icon |
| xml01-icon | `Xml01Icon` | Xml01 Icon |
| xml02-icon | `Xml02Icon` | Xml02 Icon |
| xsl01-icon | `Xsl01Icon` | Xsl01 Icon |
| xsl02-icon | `Xsl02Icon` | Xsl02 Icon |
| yelp-icon | `YelpIcon` | Yelp Icon |
| yen-circle-icon | `YenCircleIcon` | Yen Circle Icon |
| yen-icon | `YenIcon` | Yen Icon |
| yen-receive-icon | `YenReceiveIcon` | Yen Receive Icon |
| yen-send-icon | `YenSendIcon` | Yen Send Icon |
| yen-square-icon | `YenSquareIcon` | Yen Square Icon |
| yoga-ball-icon | `YogaBallIcon` | Yoga Ball Icon |
| yoga-mat-icon | `YogaMatIcon` | Yoga Mat Icon |
| yoga01-icon | `Yoga01Icon` | Yoga01 Icon |
| yoga02-icon | `Yoga02Icon` | Yoga02 Icon |
| yoga03-icon | `Yoga03Icon` | Yoga03 Icon |
| yogurt-icon | `YogurtIcon` | Yogurt Icon |
| youtube-icon | `YoutubeIcon` | Youtube Icon |
| yurt-icon | `YurtIcon` | Yurt Icon |
| zakat-icon | `ZakatIcon` | Zakat Icon |
| zap-icon | `ZapIcon` | Zap Icon |
| zeppelin-icon | `ZeppelinIcon` | Zeppelin Icon |
| zip01-icon | `Zip01Icon` | Zip01 Icon |
| zip02-icon | `Zip02Icon` | Zip02 Icon |
| zoom-circle-icon | `ZoomCircleIcon` | Zoom Circle Icon |
| zoom-icon | `ZoomIcon` | Zoom Icon |
| zoom-in-area-icon | `ZoomInAreaIcon` | Zoom In Area Icon |
| zoom-out-area-icon | `ZoomOutAreaIcon` | Zoom Out Area Icon |
| zoom-square-icon | `ZoomSquareIcon` | Zoom Square Icon |
