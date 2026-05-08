import React, { useContext } from 'react';
import svgPaths from "./svg-ttt3m02tjk";
import imgGlobalBuyerProfile from "./74f71b26c7887ef3ebcb263a78dc7f5504794003.png";
import imgImage2 from "./7d5ab65af0a506d3c55d22416e7aaeedb9eacf5d.png";
import imgImage3 from "./84b3f0c24d32f1ae315d0de8e62183a076216287.png";
import imgImage4 from "./6339fb24fc7b612a818b976910a17a697958965f.png";
import { useMarkets } from '../../lib/hooks';
import type { Market } from '../../lib/types';

type MarketContextType = {
  markets: Market[];
};

const MarketContext = React.createContext<MarketContextType>({
  markets: [],
});

function Container() {
  return (
    <div className="h-[12px] relative shrink-0 w-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 12">
        <g id="Container">
          <path d={svgPaths.p2bce57c0} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex items-center justify-center relative size-[40px]" data-name="Button">
      <Container />
    </div>
  );
}

function ButtonCssTransform() {
  return (
    <div className="content-stretch flex flex-col h-[64px] items-start justify-center py-[13px] relative shrink-0" data-name="Button:css-transform">
      <div className="flex items-center justify-center relative shrink-0 size-[38px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "20" } as React.CSSProperties}>
        <div className="flex-none scale-x-95 scale-y-95">
          <Button />
        </div>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Alibaba_PuHuiTi:Heavy',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-white tracking-[1px] whitespace-nowrap">
        <p className="leading-[28px]">HARMONIA</p>
      </div>
    </div>
  );
}

function GlobalBuyerProfile() {
  return (
    <div className="relative shrink-0 size-[46.316px]" data-name="Global Buyer Profile">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-[2.5%] max-w-none size-[95%] top-[2.5%]" src={imgGlobalBuyerProfile} />
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#e9e8e5] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] size-[40px]" data-name="Background">
      <GlobalBuyerProfile />
    </div>
  );
}

function BackgroundCssTransform() {
  return (
    <div className="content-stretch flex flex-col h-[64px] items-start justify-center py-[13px] relative shrink-0" data-name="Background:css-transform">
      <div className="flex items-center justify-center relative shrink-0 size-[38px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "20" } as React.CSSProperties}>
        <div className="flex-none scale-x-95 scale-y-95">
          <Background />
        </div>
      </div>
    </div>
  );
}

function HeaderTopAppBar() {
  return (
    <div className="backdrop-blur-[12px] bg-[#903f00] content-stretch flex h-[64px] items-center justify-between pl-[25px] pr-[25.02px] relative shrink-0 w-[390px]" data-name="Header - TopAppBar">
      <ButtonCssTransform />
      <Container1 />
      <BackgroundCssTransform />
    </div>
  );
}

function HeaderTopNavigationShellSuppressedForThisFocusedLandingStateButKeepingAMinimalistHeader() {
  return (
    <div className="bg-[#903f00] content-stretch flex flex-col items-center justify-center relative shrink-0 w-full z-[3]" data-name="Header - Top Navigation (Shell suppressed for this focused landing state, but keeping a minimalist header)">
      <HeaderTopAppBar />
    </div>
  );
}

function Heading() {
  const { markets } = useContext(MarketContext);
  const market = markets[0];
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="flex flex-col font-['PingFang_SC:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-white tracking-[-0.6px] w-full">
        <p className="leading-[32px]">{market?.name || 'Applicable to the Japanese market'}</p>
      </div>
    </div>
  );
}

function Container5() {
  const { markets } = useContext(MarketContext);
  const market = markets[0];
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#f4f3f1] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">{market?.subtitle || 'Browse Series'}</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="relative shrink-0 size-[9.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 9.33333">
        <g id="Container">
          <path d={svgPaths.pce77c00} fill="var(--fill-0, #F4F3F1)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex gap-[8px] items-center opacity-90 relative shrink-0 w-full" data-name="Container">
      <Container5 />
      <Container6 />
    </div>
  );
}

function Container3() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.4)] bottom-0 content-stretch flex flex-col gap-[8px] items-start left-0 p-[32px] right-0" data-name="Container">
      <Heading />
      <Container4 />
    </div>
  );
}

function LinkMarketCard1Japan() {
  const { markets } = useContext(MarketContext);
  const market = markets[0];
  return (
    <div className="aspect-[3/4] bg-gradient-to-b col-1 from-[#f4f3f1] from-[78.142%] justify-self-stretch overflow-clip relative rounded-[8px] row-1 shrink-0 to-[#8e8d8c]" data-name="Link - Market Card 1: Japan">
      <div className="absolute inset-[0_0_-70.67px_-7px]" data-name="image 2">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <img alt="" className="absolute max-w-none object-cover size-full" src={market?.image_url || imgImage2} />
          <div className="absolute bg-[rgba(0,0,0,0.2)] inset-0" />
        </div>
      </div>
      <Container3 />
    </div>
  );
}

function Heading1() {
  const { markets } = useContext(MarketContext);
  const market = markets[1];
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-white tracking-[-0.6px] w-full">
        <p className="leading-[32px]">{market?.name || 'Applicable to the ASEAN market'}</p>
      </div>
    </div>
  );
}

function Container9() {
  const { markets } = useContext(MarketContext);
  const market = markets[1];
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#f4f3f1] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">{market?.subtitle || 'Browse Series'}</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="relative shrink-0 size-[9.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 9.33333">
        <g id="Container">
          <path d={svgPaths.pce77c00} fill="var(--fill-0, #F4F3F1)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex gap-[8px] items-center opacity-90 relative shrink-0 w-full" data-name="Container">
      <Container9 />
      <Container10 />
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.4)] bottom-0 content-stretch flex flex-col gap-[8px] items-start left-0 p-[32px] right-0" data-name="Container">
      <Heading1 />
      <Container8 />
    </div>
  );
}

function LinkMarketCard2AseanGift() {
  const { markets } = useContext(MarketContext);
  const market = markets[1];
  return (
    <div className="aspect-[3/4] bg-[#f4f3f1] col-1 justify-self-stretch overflow-clip relative rounded-[8px] row-2 shadow-[0px_0px_4px_2px_rgba(0,0,0,0.25)] shrink-0" data-name="Link - Market Card 2: ASEAN Gift">
      <div className="absolute inset-[-35.33px_-82px_-35.34px_-10px]" data-name="image 3">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={market?.image_url || imgImage3} />
      </div>
      <Container7 />
    </div>
  );
}

function Heading2() {
  const { markets } = useContext(MarketContext);
  const market = markets[2];
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-white tracking-[-0.6px] w-full">
        <p className="leading-[32px]">{market?.name || 'Special Gift Box Series'}</p>
      </div>
    </div>
  );
}

function Container13() {
  const { markets } = useContext(MarketContext);
  const market = markets[2];
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#f4f3f1] text-[14px] whitespace-nowrap">
        <p className="leading-[20px]">{market?.subtitle || 'Browse Series'}</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="relative shrink-0 size-[9.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 9.33333">
        <g id="Container">
          <path d={svgPaths.pce77c00} fill="var(--fill-0, #F4F3F1)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex gap-[8px] items-center opacity-90 relative shrink-0 w-full" data-name="Container">
      <Container13 />
      <Container14 />
    </div>
  );
}

function Container11() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.4)] bottom-[0.01px] content-stretch flex flex-col gap-[8px] items-start left-0 p-[32px] right-0" data-name="Container">
      <Heading2 />
      <Container12 />
    </div>
  );
}

function LinkMarketCard3AseanFoodservice() {
  const { markets } = useContext(MarketContext);
  const market = markets[2];
  return (
    <div className="aspect-[3/4] bg-[#f4f3f1] col-1 justify-self-stretch overflow-clip relative rounded-[8px] row-3 shadow-[0px_0px_4px_1px_rgba(0,0,0,0.25)] shrink-0" data-name="Link - Market Card 3: ASEAN Foodservice">
      <div className="absolute inset-[-2.66px_-11px_-0.01px_0]" data-name="image 4">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={market?.image_url || imgImage4} />
      </div>
      <div className="absolute bg-gradient-to-t from-[rgba(26,28,26,0.8)] inset-0 to-[rgba(26,28,26,0)] via-1/2 via-[rgba(26,28,26,0.2)]" data-name="Gradient" />
      <Container11 />
    </div>
  );
}

function Container2() {
  return (
    <div className="flex-[1_0_0] gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[___477.33px_477.33px_477.33px] h-[1495.98px] max-w-[1280px] min-w-px relative" data-name="Container">
      <LinkMarketCard1Japan />
      <LinkMarketCard2AseanGift />
      <LinkMarketCard3AseanFoodservice />
    </div>
  );
}

function MainContentCanvas() {
  return (
    <div className="relative shrink-0 w-full z-[2]" data-name="Main Content Canvas">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center pb-[96px] pt-[32px] px-[16px] relative size-full">
          <Container2 />
        </div>
      </div>
    </div>
  );
}

function Margin() {
  return (
    <div className="h-[22px] relative shrink-0 w-[18px]" data-name="Margin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 22">
        <g id="Margin">
          <path d={svgPaths.p20793584} fill="var(--fill-0, #B45309)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b45309] text-[12px] tracking-[0.5px] uppercase whitespace-nowrap">
        <p className="leading-[normal]">theme</p>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-center justify-center left-[48px] top-[calc(50%+0.5px)]" data-name="Link">
      <Margin />
      <Container15 />
    </div>
  );
}

function Margin1() {
  return (
    <div className="h-[16.364px] relative shrink-0 w-[18px]" data-name="Margin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 16.3636">
        <g id="Margin">
          <path d={svgPaths.p2889b5c0} fill="var(--fill-0, #988C84)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col h-[17.273px] items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] h-[17.273px] justify-center leading-[0] not-italic relative shrink-0 text-[#988c84] text-[12px] tracking-[0.5px] uppercase w-[34.545px]">
        <p className="leading-[17px]">SORT</p>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="content-stretch flex flex-col gap-[0.364px] h-[33.636px] items-center justify-center relative" data-name="Link">
      <Margin1 />
      <Container16 />
    </div>
  );
}

function Margin2() {
  return (
    <div className="h-[24px] relative shrink-0 w-[16px]" data-name="Margin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 24">
        <g id="Margin">
          <path d={svgPaths.pc679c40} fill="var(--fill-0, #564338)" fillOpacity="0.6" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(86,67,56,0.6)] tracking-[0.5px] uppercase whitespace-nowrap">
        <p className="leading-[17px]">REQUEST</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-center justify-center left-[220px] top-[calc(50%-0.5px)]" data-name="Link">
      <Margin2 />
      <Container17 />
    </div>
  );
}

function Margin3() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Margin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Margin">
          <path d={svgPaths.p12995800} fill="var(--fill-0, #988C84)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#988c84] text-[12px] tracking-[0.5px] uppercase whitespace-nowrap">
        <p className="leading-[17px]">ME</p>
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-center justify-center left-[322px] top-[calc(50%-0.5px)]" data-name="Link">
      <Margin3 />
      <Container18 />
    </div>
  );
}

function BottomNavBarMobile() {
  return (
    <div className="backdrop-blur-[8px] bg-[rgba(250,249,246,0.9)] h-[80px] relative shrink-0 w-[390px] z-[1]" data-name="BottomNavBar (Mobile)">
      <div aria-hidden="true" className="absolute border-[rgba(180,83,9,0.1)] border-solid border-t inset-0 pointer-events-none shadow-[0px_-4px_20px_0px_rgba(86,67,56,0.05)]" />
      <Link />
      <div className="-translate-y-1/2 absolute flex h-[37px] items-center justify-center left-[135px] top-[calc(50%+1.5px)] w-[38px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "40" } as React.CSSProperties}>
        <div className="flex-none scale-x-[110.00000000000001%] scale-y-[110.00000000000001%]">
          <Link1 />
        </div>
      </div>
      <Link2 />
      <Link3 />
    </div>
  );
}

export default function MarketSelection() {
  const { markets } = useMarkets();
  return (
    <MarketContext.Provider value={{ markets }}>
      <div className="content-stretch flex flex-col isolate items-start relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(250, 249, 246) 0%, rgb(250, 249, 246) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="Market Selection">
        <HeaderTopNavigationShellSuppressedForThisFocusedLandingStateButKeepingAMinimalistHeader />
        <MainContentCanvas />
        <BottomNavBarMobile />
      </div>
    </MarketContext.Provider>
  );
}