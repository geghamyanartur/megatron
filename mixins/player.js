import { mapGetters, mapActions } from "vuex";

export default {
    computed: {
        ...mapGetters({
            address: "auth/address",
            player: "auth/player",
        }),
    },
    data() {
        return {
            updateInterval: null,
        };
    },
    async mounted() {
        await this.login();
        if (this.address) {
            await this.loadPlayer(this.address);
            await this.loadReferrals(this.address);
        }
        this.updateInterval = setInterval(() => {
            if (this.address) {
                this.loadPlayer(this.address);
            }
        }, 3000);
    },
    destroyed() {
        clearInterval(this.updateInterval);
    },
    methods: {
        ...mapActions({
            login: "auth/login",
            loadPlayer: "auth/loadPlayer",
            loadReferrals: "auth/loadReferrals",
        }),
    },
    watch: {
        address(to, from) {
            if (to) {
                if (from) {
                    window.location.reload();
                }
                this.loadPlayer(to);
            }
        },
    },
}