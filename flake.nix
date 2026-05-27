{
  description = "Development shell for personal-website";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
  };

  outputs = {nixpkgs, ...}: let
    systems = [
      "aarch64-darwin"
      "aarch64-linux"
      "x86_64-darwin"
      "x86_64-linux"
    ];
    forAllSystems = nixpkgs.lib.genAttrs systems;
  in {
    devShells = forAllSystems (system: let
      pkgs = import nixpkgs {inherit system;};
      nodejs = pkgs.nodejs_26;
    in {
      default = pkgs.mkShell {
        name = "personal-website";

        packages = with pkgs; [
          nodejs
          (pnpm.override {inherit nodejs;})
          yarn

          typescript
          vtsls
          astro-language-server
          vscode-langservers-extracted

          nil
          alejandra
        ];
      };
    });

    formatter = forAllSystems (system: nixpkgs.legacyPackages.${system}.alejandra);
  };
}
