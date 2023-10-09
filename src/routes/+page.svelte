<head>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Open+Sans:400,600&display=swap">
</head>
<script lang="ts">
    import type { PageData } from './$types';
    import type { Player } from '$lib/server/types';
    export let data: PageData;

    let total = -1;
    let search_term = "";

    async function clickMe() {
        console.log(search_term);
        const response = await fetch(`/?search=${search_term}`, {
			method: 'GET',
            headers: new Headers({
                "ngrok-skip-browser-warning": "69420",
            }),
		});

		let tmp = await response.json() as Player[];
        data = {players: tmp};
        // console.log(total);
    }
    enum TeamIds {
        Devils = 1,
        Islanders,
        Rangers,
        Flyers,
        Penguins,
        Bruins,
        Sabres,
        Canadiens,
        Senators,
        MapleLeafs,
        Hurricanes = 12,
        Panthers,
        Lightning,
        Capitals,
        Blackhawks,
        RedWings,
        Predators,
        Blues,
        Flames,
        Avalanche,
        Oilers,
        Canucks,
        Ducks,
        Stars = 25,
        Kings = 26,
        Sharks = 28,
        BlueJackets = 29,
        Wild = 30,
        Jets = 52,
        Coyotes = 53,
        GoldenKnights = 54,
        Kraken = 55,
    }

    function id_to_team(id: number) {
        let value: TeamIds = id;
        switch (value) {
            case TeamIds.MapleLeafs: {
                return "Maple Leafs";
            }
            case TeamIds.RedWings: {
                return "Red Wings";
            }
            case TeamIds.BlueJackets: {
                return "Blue Jackets";
            }
            case TeamIds.GoldenKnights: {
                return "Golden Knights";
            }
            default: {
                return TeamIds[id];
            }
        }
    }

    function posi_to_posi(pos: string) {
        if (pos == "R") {
            return "RW";
        }
        if (pos == "L") {
            return "LW";
        }
        return pos;
    }
</script>

<div class="header">
    <h1>Les longshots du Pool à Pawn</h1>
    <div class="find-text">Si tu es capable de trouver 5 joueurs actifs qui ne sont pas dans la liste, tu gagnes une bière 🍺</div>
    <input bind:value={search_term} on:input={() => clickMe()} placeholder="Search for a player..." />
</div>
<table class="table">
    <thead>
        <tr>
            <th>Name</th>
            <th>Position</th>
            <th>Team</th>
        </tr>
    </thead>
    <tbody>
        {#each data.players as player}
            <tr>
                <td>{player.name}</td>
                <td>{posi_to_posi(player.position)}</td>
                <td>{id_to_team(player.teamId)}</td>
            </tr>
        {/each}
    </tbody>
</table>
<style>
    /* Add styles to improve table appearance */
    table {
      border-collapse: collapse;
      width: 100%;
      font-family: 'Open Sans', sans-serif; /* Apply Open Sans font */
    }

    th, td {
      border: 1px solid #ddd;
      padding: 8px;
      text-align: left;
      white-space: nowrap; /* Prevent text from wrapping */

    }

    th {
      background-color: #f2f2f2;
    }

    th:nth-child(1) {
        width: 40%; /* Use percentage for the "Name" column */
    }

    th:nth-child(2) {
        width: 20%; /* Use percentage for the "Position" column */
    }

    th:nth-child(3) {
        width: 40%; /* Use percentage for the "Team" column */
    }

    tr:nth-child(even) {
      background-color: #f2f2f2;
    }

    tr:hover {
      background-color: #ddd;
    }

    input[type="text"] {
      width: 100%;
      padding: 10px;
      border: 1px solid #ccc;
      border-radius: 4px;
      font-size: 16px; /* Increase font size for better visibility */
      margin-bottom: 10px;
      font-family: 'Open Sans', sans-serif; /* Apply Open Sans font */
    }

    h1 {
      font-size: 28px; /* Increase font size for the title */
      text-align: center; /* Center align the title */
      font-family: 'Open Sans', sans-serif; /* Apply Open Sans font */
    }

    .header {
      text-align: center;
      margin-bottom: 20px;
    }

    /* Add style for the "find a player" text */
    .find-text {
      text-align: center;
      font-size: 18px; /* Font size for the "find a player" text */
      margin-bottom: 10px; /* Add some space below the text */
      font-family: 'Open Sans', sans-serif; /* Apply Open Sans font */
    }
</style>
