import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import AnimatedContent from './AnimatedContent';
import byMySideContent from './bymyside-content.html?raw';
import './styles.css';
import './bymyside-inline.css';
import './coffee-inline.css';
import './nimo-inline.css';

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ProfileText />
        <NimoProject />
        <ByMySideProject />
        <ByMySideScrollGallery />
        <CoffeeGroundsProject />
        <FinalStatement />
      </main>
    </>
  );
}

function Nav() {
  const [onDark, setOnDark] = useState(false);

  useEffect(() => {
    const updateNavTone = () => {
      setOnDark(window.scrollY > window.innerHeight * 0.72);
    };
    updateNavTone();
    window.addEventListener('scroll', updateNavTone, { passive: true });
    window.addEventListener('resize', updateNavTone);
    return () => {
      window.removeEventListener('scroll', updateNavTone);
      window.removeEventListener('resize', updateNavTone);
    };
  }, []);

  return (
    <nav className={`nav ${onDark ? 'onDark' : ''}`}>
      <a href="#top" className="brandText">Southern University of Science and Technology</a>
      <div className="navLinks">
        <a href="#profile">Profile</a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <video className="heroVideo" autoPlay muted loop playsInline poster="/media/coffee-a-01.jpg">
        <source src="/media/hero-loop.mp4" type="video/mp4" />
      </video>
      <div className="heroShade" />
      <div className="heroPortrait" aria-hidden="true">
        <img src="/media/profile-cutout.png" alt="" />
      </div>
      <div className="heroInner">
        <p className="heroYear">2026</p>
        <p className="eyebrow">Industrial Design / Intelligent Hardware</p>
        <h1>PORTFOLIO</h1>
        <p className="heroName">刘润泽</p>
        <p className="heroText">
          以理性秩序驾驭技术复杂度，在结构、曲线与交互之间，构建清晰而有力量的产品体验。
        </p>
      </div>
      <div className="heroStats">
        <span><strong>7.5</strong><em>IELTS</em></span>
        <span><strong>02</strong><em>专利项目</em></span>
      </div>
    </section>
  );
}

function ProfileText() {
  const featureImages = [
    { src: '/media/nimo-full-light.jpg', label: '人形机器人', name: 'NIMO' },
    { src: '/media/page2-bymyside.jpg', label: '辅助设施', name: 'ByMySide' },
    { src: '/media/page2-coffee.jpg', label: '桌面设备', name: '啡晶体咖啡渣回收机' }
  ];

  const facts = [
    ['教育背景', '南方科技大学 / 工业设计'],
    ['关注方向', '曲面设计、光影设计、轻量化设计与 CMF'],
    ['设计能力', 'SolidWorks / Rhino / Figma'],
    ['语言能力', 'IELTS 7.5']
  ];

  return (
    <section className="profileText" id="profile">
      <div className="profileMark" aria-hidden="true" />
      <div className="profileHeader">
        <p className="sectionLabel">Profile</p>
        <h2>ABOUT ME</h2>
      </div>
      <div className="profileGrid">
        <div className="profileCopy">
          <div className="profileIntro">
            <p>
              刘润泽，就读于南方科技大学工业设计专业，曾经参加新加坡南洋理工大学机械工程暑期项目、清华大学智能产业研究院具身智能冬令营。具备手绘表达、三维建模、结构理解与原型推进能力，能够在设计思维与工程思维之间建立清晰的转译关系。
            </p>
            <p>
              我更关注产品从形态、结构、CMF 到原型验证的连续推进：让概念不仅停留在视觉表达，而是能进入制造逻辑、使用场景和工程协作。
            </p>
          </div>
          <div className="profileFacts">
            {facts.map(([label, value]) => (
              <p key={label}>
                <span className="factLabel">{label}</span>
                <span className="factValue">{value}</span>
              </p>
            ))}
          </div>
        </div>
        <div className="profileWorks" aria-label="Selected project images">
          {featureImages.map((image, index) => (
            <AnimatedContent
              className="rightSlideOut"
              key={image.src}
              distance={72}
              direction="horizontal"
              reverse={false}
              duration={1.05}
              ease="power3.out"
              initialOpacity={0}
              animateOpacity
              scale={0.96}
              threshold={0.2}
              delay={index * 0.12}
            >
              <figure className="profileWorkImage">
                <img src={image.src} alt={image.label} />
                <figcaption>
                  <span>{image.label}</span>
                  <small>{image.name}</small>
                </figcaption>
              </figure>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}

function ByMySideProject() {
  return (
    <div
      className="bmsInline"
      aria-label="ByMySide 项目完整展示"
      dangerouslySetInnerHTML={{ __html: byMySideContent }}
    />
  );
}

function ByMySideScrollGallery() {
  const items = Array.from({ length: 8 }, (_, index) => ({
    image: `/media/bms-scroll-${String(index + 1).padStart(2, '0')}.jpg`
  }));

  return (
    <section className="bmsScrollSection" aria-label="ByMySide 图片滚动展示">
      <div className="bmsScrollStage">
        <div className="bmsStaticStrip">
          {items.map((item, index) => (
            <figure key={item.image}>
              <img src={item.image} alt={`ByMySide 过程影像 ${index + 1}`} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function CoffeeGroundsProject() {
  const flow = [
    {
      index: '01',
      title: '放置模具',
      src: '/media/coffee-flow-mold.jpg',
      alt: '啡晶体咖啡皂制作流程：放置模具',
      copy: '用户将咖啡皂模具放入设备工作区，开启一次可参与的再生制作体验。'
    },
    {
      index: '02',
      title: '投放皂基',
      src: '/media/coffee-flow-soapbase.jpg',
      alt: '啡晶体咖啡皂制作流程：投放皂基',
      copy: '皂基与咖啡渣作为主要材料进入系统，废弃物被转译为可感知的消费材料。'
    },
    {
      index: '03',
      title: '观察制作',
      src: '/media/coffee-flow-observe.jpg',
      alt: '啡晶体咖啡皂制作流程：观察制作过程',
      copy: '透明舱体保留机械运动与材料变化过程，让等待转化为品牌体验的一部分。'
    },
    {
      index: '04',
      title: '制作完成',
      src: '/media/coffee-flow-finish.jpg',
      alt: '啡晶体咖啡皂制作流程：制作完成',
      copy: '设备完成搅拌、冷却与成型，将咖啡消费后的残余材料转化为新的产品。'
    },
    {
      index: '05',
      title: '取得成品',
      src: '/media/coffee-flow-take.jpg',
      alt: '啡晶体咖啡皂制作流程：取得成品',
      copy: '用户取走咖啡皂，获得一件带有场景记忆的再生消费品。'
    }
  ];

  const cards = [
    {
      title: '整机渲染图',
      src: '/media/coffee-render.jpg',
      alt: '啡晶体整机渲染图',
      imageOnly: true
    },
    {
      title: '三轴机械臂',
      src: '/media/coffee-card-arm.jpg',
      alt: '啡晶体三轴机械臂结构',
      copy: '将运动机构转化为可观看的制作表演，强化桌面设备的精密感与消费仪式感。'
    },
    {
      title: '搅拌系统',
      src: '/media/coffee-card-mix.jpg',
      alt: '啡晶体搅拌系统',
      copy: '让材料混合过程从隐藏工序变为体验界面，建立咖啡渣再生的直观可信度。'
    },
    {
      title: '冷却系统',
      src: '/media/coffee-card-cool.jpg',
      alt: '啡晶体冷却系统',
      copy: '通过透明结构和秩序化部件组织，让成型与冷却环节保持清晰、完整的工程表达。'
    },
    {
      title: '结构与维护逻辑',
      src: '/media/coffee-card-explode.jpg',
      alt: '啡晶体工程爆炸图',
      copy: '深度参与机械结构设计，将外观秩序、传动系统与成型机构整合为完整样机，体现项目从设计表达到工程实现的高完成度。'
    },
  ];

  return (
    <section className="coffeeInline" aria-label="CoffeeGrounds 啡晶体咖啡渣回收机项目">
      <section className="coffeeHero">
        <div className="coffeeHeroVisual" aria-hidden="true" />
        <div className="coffeeHeroPanel">
          <p className="coffeeKicker">PROJECT 02 / BRAND EXPERIENCE</p>
          <h2>啡晶体</h2>
          <h3>咖啡渣再生体验设备</h3>
          <p className="coffeeRole">我的角色：外观设计 / 结构设计 / CMF 全权负责</p>
          <div className="coffeeDivider" />
          <p className="coffeeLead">
            啡晶体面向咖啡消费场景，将咖啡渣从被丢弃的残余物转化为可观察、可参与、可带走的咖啡皂制作体验。
          </p>
          <p className="coffeeLead">
            设备通过透明机械结构、暖色 CMF 与桌面化体量，构建一种带有品牌记忆的再生消费仪式。
          </p>
          <figure className="coffeeHeroSoap">
            <img src="/media/coffee-soap-result.jpg" alt="啡晶体咖啡皂成品" />
            <figcaption>成品咖啡皂</figcaption>
          </figure>
        </div>
      </section>

      <section className="coffeeBridge" aria-label="CoffeeGrounds 核心洞察">
        <div className="coffeeBridgeInner">
          <p>核心洞察</p>
          <div className="coffeeBridgeBody">
            <blockquote>“再生不应只是处理废弃物，而应成为一次能被看见、参与和带走的消费体验”</blockquote>
          </div>
        </div>
      </section>

      <section className="coffeeFlowSection">
        <header className="coffeeFlowHead">
          <p>啡晶体 服务流程</p>
          <h2>体验流程</h2>
        </header>
        <div className="coffeeFlow" aria-label="啡晶体咖啡皂制作流程">
          {flow.map(step => (
            <article key={step.index}>
              <span>{step.index}</span>
              <figure>
                <img src={step.src} alt={step.alt} />
              </figure>
              <strong>{step.title}</strong>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="coffeeDetails" aria-label="啡晶体设计细节">
        <div className="coffeeDetailIntro">
          <p>产品构成与设计细节</p>
        </div>
        <div className="coffeeDecisionLayout">
          <article className="coffeeRenderCard">
            <img src={cards[0].src} alt={cards[0].alt} />
          </article>
          <div className="coffeeDecisionGrid">
            {cards.slice(1).map(card => (
              <article className="coffeeDecisionCard" key={card.title}>
                <img src={card.src} alt={card.alt} />
                <div>
                  <h3>{card.title}</h3>
                  <p>{card.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="coffeeOutcome">
        <figure>
          <img src="/media/coffee-soap-result.jpg" alt="啡晶体最终产物咖啡皂实拍" />
        </figure>
        <div>
          <p>Final Outcome</p>
          <h2>把一杯咖啡之后的残余，转化为可以被带走的品牌记忆。</h2>
          <span>图片为设备生产的咖啡皂样品实拍。</span>
        </div>
      </section>
    </section>
  );
}

function NimoProject() {
  const images = [
    { src: '/media/nimo-head-front.jpg', title: '正面表情', copy: '以导光眼部和简洁面部比例建立机器人第一视觉记忆。' },
    { src: '/media/nimo-light-eye.jpg', title: '立体导光眼睛', copy: '以导光结构强化面部识别度，让光成为高级、冷静的科技表情。' },
    { src: '/media/nimo-half.jpg', title: '半身姿态', copy: '以圆润肩颈和稳定躯干建立可靠、友好的产品气质。' },
    { src: '/media/nimo-back-texture.jpg', title: '背部质感', copy: '通过 CMF 与细节收边强化产品的完整度。' }
  ];

  return (
    <section className="nimoInline" aria-label="NIMO 人形机器人项目展示">
      <section className="nimoHero">
        <div className="nimoHeroVisual" aria-hidden="true" />
        <div className="nimoHeadDecor" aria-hidden="true" />
        <div className="nimoHeroCopy">
          <p className="nimoKicker">PROJECT 01 / HUMANOID ROBOT</p>
          <h2>NIMO</h2>
          <h3>人形机器人外观与 CMF 设计</h3>
          <p className="nimoRole">我的角色：外观设计 / CMF</p>
          <p className="nimoLead">
            NIMO 以柔和曲面、清晰比例与导光表情建立高级、清晰的机器人形象，让智能硬件在视觉、光感与 CMF 层面呈现更强的科技质感。
          </p>
        </div>
      </section>

      <section className="nimoGallery" aria-label="NIMO 图片展示">
        <header className="nimoGalleryHead">
          <p>形态、光感与 CMF</p>
          <h2>视觉展示</h2>
        </header>
        <div className="nimoGrid">
          <div className="nimoSmallGrid">
            {images.map((image, index) => (
              <article className="nimoCard" key={image.src}>
                <img src={image.src} alt={`NIMO ${image.title}`} />
                <div>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{image.title}</h3>
                  <p>{image.copy}</p>
                </div>
              </article>
            ))}
          </div>
          <article className="nimoSketchCard">
            <img src="/media/nimo-sketch-iteration.jpg" alt="NIMO 手绘迭代" />
            <div>
              <span>05</span>
              <h3>手绘迭代</h3>
              <p>围绕头部比例、面部识别度与曲面关系进行外观推敲。</p>
            </div>
          </article>
        </div>
      </section>
    </section>
  );
}

function FinalStatement() {
  return (
    <section className="finalStatement" aria-label="Portfolio closing statement">
      <div className="finalStatementBg" aria-hidden="true" />
      <div className="finalStatementInner">
        <p>
          在形态、结构与光影之间，我持续把技术的复杂度转化为可被理解、信任并记住的产品体验.
        </p>
        <span>谢谢观看 / 刘润泽 / 2026</span>
      </div>
    </section>
  );
}

createRoot(document.getElementById('root')).render(<App />);
