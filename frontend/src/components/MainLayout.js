import "./MainLayout.css";

const MainLayout = ({
  HeaderComp,
  LeftPanelComp,
  RightPanelComp,
  FooterComp,
}) => {
  return (
    <div className="main-layout">
      {HeaderComp && <HeaderComp />}
      <div className="content-area">
        <div style={{ flex: 1 }}>{LeftPanelComp && <LeftPanelComp />}</div>
        <div style={{ flex: 1 }}>{RightPanelComp && <RightPanelComp />}</div>
      </div>
      {FooterComp && <FooterComp />}
    </div>
  );
};

export default MainLayout;
