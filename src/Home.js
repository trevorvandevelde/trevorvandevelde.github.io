import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { withRouter } from "react-router-dom";
import CommandPalette from "react-command-palette";
import chrome from "react-command-palette/dist/themes/chrome-theme";
import "react-command-palette/dist/themes/chrome.css";
import { commandCreator, getCommandsSource } from "./commandUtils";
import content from "./content";
import ProjectGallery from "./ProjectGallery";
import hackingGrains1 from "./pictures/home/hackingGrains1.jpg";
import hackingGrainsMahjong from "./pictures/home/hackingGrains_Mahjong.jpeg";
import superlubricity1 from "./pictures/home/LocusEnsemble2024.05.25-315.jpg"
import cockpit1 from "./pictures/home/MUTEK27_Jenn Mong-Trevor Van de Velde_Bruno Aïello-Destombes_DSC02823.jpg";
import bodypic from "./pictures/home/bodypic.jpg";
import marionette from "./pictures/home/marionette.jpg";
import "./css/page-layout.css";
import {
  getLeftColStyle,
  getCommandPaletteStyle,
  normalizePath,
  SharedCommandPalette,
  SharedHeader,
  SharedContact
} from "./sharedLayout";

const featuredProjects = [
  {
    title: "Hacking Grains (2022)",
    image: hackingGrains1,
    alt: "Hacking Grains, project view 1",
    year: 2022,
    path: content.projects["hacking-grains"].path
  },
  {
    title: "",
    image: hackingGrainsMahjong,
    alt: "Hacking Grains performance with amplified rice",
    year: 2022,
    path: content.projects["hacking-grains"].path
  },
  {
    title: "COCKPIT (2026)",
    image: cockpit1,
    alt: "Cockpit, project view 2",
    year: 2026,
    path: content.projects["COCKPIT"].path
  },
  {
    title: "MARIONETTE(S) (2025)",
    image: marionette,
    alt: "Two MARIONETTE(S) performers using string controllers around a drum",
    year: 2026,
    path: content.projects["MARIONETTE(S)"].path
  },
  {
    title: "SUPERLUBRICITY (2024)",
    image: superlubricity1,
    alt: "SUPERLUBRICITY, project view 1",
    year: 2024,
    path: content.projects["SUPERLUBRICITY"].path
  },
  {
    title: "the body you dream of is your own (2020)",
    image: bodypic,
    alt: "An eye on a television screen from the body you dream of is your own",
    year: 2020,
    path: content.projects["the-body-you-dream-of-is-your-own"].path
  }
];

class Home extends React.Component {

  state = {
    searchQuery: ""
  };

  handleSearchChange = (query) => {
    this.setState({ searchQuery: query });
  };

  

  render() {
    const { isMobile, unProcessedCommands } = this.props;

    const commandsSource = getCommandsSource(content, unProcessedCommands, this.state.searchQuery);
    const commands = commandCreator(commandsSource, this.props.history, this.state.searchQuery);

    const currentPath = normalizePath(window.location.pathname);
    const filteredCommands = commands.filter(
      cmd => normalizePath(cmd.path) !== currentPath
    );

    const leftColStyle = getLeftColStyle(isMobile);
    const commandPaletteStyle = getCommandPaletteStyle(isMobile);



    return (
      <Container fluid>
        <Row className={`page-row home-row${isMobile ? " page-row-mobile" : ""}`}>

           <Col className="page-navigation" style={leftColStyle}>
            <div className="page-command-palette" style={commandPaletteStyle}>
                <SharedHeader />
                <SharedCommandPalette commands={filteredCommands} isMobile={isMobile} width={isMobile ? "100%" : undefined} />
                <SharedContact />
              </div>
          </Col>
        
          <Col className="page-content">
            <ProjectGallery projects={featuredProjects} />
          </Col>
           </Row>
      </Container>
    );
  }
}

export default withRouter(Home);
