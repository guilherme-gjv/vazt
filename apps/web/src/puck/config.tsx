import { Config } from "@puckeditor/core";
import { PuckHeading, PuckHeadingProps } from "./components/PuckHeading";
import { PuckParagraph, PuckParagraphProps } from "./components/PuckParagraph";
import { PuckImage, PuckImageProps } from "./components/PuckImage";
import { PuckQuote, PuckQuoteProps } from "./components/PuckQuote";
import { PuckDivider, PuckDividerProps } from "./components/PuckDivider";

type Props = {
  Heading: PuckHeadingProps;
  Paragraph: PuckParagraphProps;
  Image: PuckImageProps;
  Quote: PuckQuoteProps;
  Divider: PuckDividerProps;
};

export const puckConfig: Config<Props> = {
  components: {
    Heading: {
      fields: {
        text: { type: "text" },
        level: {
          type: "select",
          options: [
            { label: "H1", value: "h1" },
            { label: "H2", value: "h2" },
            { label: "H3", value: "h3" },
            { label: "H4", value: "h4" },
          ],
        },
        alignment: {
          type: "select",
          options: [
            { label: "Left", value: "left" },
            { label: "Center", value: "center" },
            { label: "Right", value: "right" },
          ],
        },
      },
      defaultProps: {
        text: "Your Heading Here",
        level: "h2",
        alignment: "left",
      },
      render: PuckHeading,
    },
    Paragraph: {
      fields: {
        text: { type: "textarea" },
      },
      defaultProps: {
        text: "Your paragraph text here.",
      },
      render: PuckParagraph,
    },
    Image: {
      fields: {
        src: { type: "text" },
        alt: { type: "text" },
        caption: { type: "text" },
      },
      defaultProps: {
        src: "/placeholder.png",
        alt: "Image",
        caption: "",
      },
      render: PuckImage,
    },
    Quote: {
      fields: {
        text: { type: "textarea" },
        author: { type: "text" },
      },
      defaultProps: {
        text: "Insert quote here.",
        author: "",
      },
      render: PuckQuote,
    },
    Divider: {
      fields: {
        spacing: {
          type: "select",
          options: [
            { label: "Small", value: "small" },
            { label: "Medium", value: "medium" },
            { label: "Large", value: "large" },
          ],
        },
      },
      defaultProps: {
        spacing: "medium",
      },
      render: PuckDivider,
    },
  },
};
