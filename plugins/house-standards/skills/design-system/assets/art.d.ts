export type ArtName =
  | "bowl"
  | "pot"
  | "pan"
  | "pasta"
  | "board"
  | "roast"
  | "loaf"
  | "cake"
  | "pie"
  | "salad"
  | "garden"
  | "kitchen"
  | "bathroom"
  | "loft"
  | "decorating"
  | "tram"
  | "suitcase"
  | "toolbox"
  | "room"
  | "plans"
  | "home"
  | "jar"
  | "cookbook"
  | "table"
  | "basket"
  | "signpost"
  | "groceries"
  | "paid"
  | "rest";

/** The canvas every drawing shares. */
export declare const ART_VIEWBOX: string;
/** What goes inside each drawing's <svg>, by name. */
export declare const ART: Readonly<Record<ArtName, string>>;

export interface ArtOptions {
  /** Trades the drawing's sage and lilac. */
  swap?: boolean;
  /** Crops it to a square, for a row's lead. */
  square?: boolean;
  /** One more class, such as ls-blank__art. */
  className?: string;
}

/** A drawing as an <svg> string, hidden from screen readers. Throws on a name that isn't in ART. */
export declare function artSvg(name: ArtName, options?: ArtOptions): string;
