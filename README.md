# Engin Yiğit – CV & Engineering Portfolio

Personal CV and technical portfolio website of Engin Yiğit, an electrical engineer focused on energy systems, mathematical modelling, simulation, transformers and technical analysis.

## Live Website

[https://engin-yigit.github.io/](https://engin-yigit.github.io/)

## About

This website presents my professional background, education, technical competencies, engineering portfolio projects and publications.

It is intended as a supplementary online profile alongside my formal PDF résumé.

## Portfolio Projects

### Grid Connection of a PV and Battery Storage Park

Connection study in a rural 20 kV SimBench network using Python and pandapower.

- Two connection points: a nearby feeder and the substation busbar
- Annual load flows in 15-minute steps with an export limit
- Curtailment and net energy with and without battery storage

[GitHub Repository](https://github.com/engin-yigit/netzanschluss-pv-batteriespeicher)

### Power Distribution of an Industrial Plant

Preliminary design of a 20/0.4 kV supply using Python and pandapower.

- One 1,600 kVA transformer compared with two 800 kVA transformers
- Supply after a transformer failure with load shedding
- Cable sizing, short-circuit currents following the IEC 60909 method and protection grading

[GitHub Repository](https://github.com/engin-yigit/energieverteilung-industriebetrieb)

### Short Circuit and Protection Selectivity

Short-circuit and protection-grading study of a 20 kV network with a PV park using Python and pandapower.

- Short-circuit currents following the IEC 60909 method
- Protection grading for 0 to 7.5 MVA of PV power
- Effect of sustained reverse power flow on backup protection

[GitHub Repository](https://github.com/engin-yigit/kurzschluss-und-schutzselektivitaet)

### Charging Control or Transformer Replacement

Low-voltage network study with 86 charging points using Python and pandapower.

- Static estimate compared with 15-minute load-flow time series
- Stress test with 2.5 times the base load
- Charging control and a 400 kVA transformer as options

[GitHub Repository](https://github.com/engin-yigit/netzplanung-elektromobilitaet)

### Grid Connection of a 2.5 MW Industrial Site

Connection study in the 22 kV CINELDI reference network using Python and pandapower.

- Hourly load flows over one year (8,760 h)
- Normal operation and backup supply
- Import limitation compared with grid reinforcement

[GitHub Repository](https://github.com/engin-yigit/netzanschluss-grossverbraucher)

## Main Features

- Responsive CV and portfolio layout
- Light and dark mode
- Downloadable PDF résumé
- GitHub and technical-report links
- German-language content
- Mobile-friendly presentation
- SEO and social-sharing metadata
- Redesigned competencies and sidebar sections

## Technologies

- Jekyll
- Liquid
- HTML
- SCSS
- JavaScript
- GitHub Pages

## Theme and Credits

This website is a customized implementation based on:

- [Online CV Jekyll Theme by sharu725](https://github.com/sharu725/online-cv)
- [Orbit Resume/CV Design by Xiaoying Riley](https://themes.3rdwavemedia.com/bootstrap-templates/resume/orbit-free-resume-cv-bootstrap-theme-for-developers/)

The original theme structure and design attribution are retained in accordance with the included license conditions.

The content, portfolio presentation, dark-mode implementation, PDF résumé integration, revised sidebar, SEO configuration and other website customizations were adapted for this personal engineering portfolio.

## License

See [LICENSE.md](LICENSE.md) for the license terms inherited from the original theme and design.
